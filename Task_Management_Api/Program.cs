using Microsoft.EntityFrameworkCore;
using TaskManagement.API.Data;
using TaskManagement.API.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("TaskManagementDb"));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "Task Management API", Version = "v1" });
});

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors();

// ---------- Tasks ----------
var tasks = app.MapGroup("/api/tasks").WithTags("Tasks");

tasks.MapGet("/", async (AppDbContext db, Guid? projectId, TaskStatusType? status, TaskPriority? priority, Guid? assigneeId) =>
{
    var query = db.Tasks.AsQueryable();
    if (projectId is not null) query = query.Where(t => t.ProjectId == projectId);
    if (status is not null) query = query.Where(t => t.Status == status);
    if (priority is not null) query = query.Where(t => t.Priority == priority);
    if (assigneeId is not null) query = query.Where(t => t.AssigneeId == assigneeId);

    var items = await query.OrderByDescending(t => t.CreatedAt).ToListAsync();
    return Results.Ok(items.Select(ToDto));
});

tasks.MapGet("/{id:guid}", async (Guid id, AppDbContext db) =>
{
    var t = await db.Tasks.FindAsync(id);
    return t is null ? Results.NotFound() : Results.Ok(ToDto(t));
});

tasks.MapPost("/", async (CreateTaskDto dto, AppDbContext db) =>
{
    var task = new TaskItem
    {
        Title = dto.Title,
        Description = dto.Description,
        Priority = dto.Priority,
        ProjectId = dto.ProjectId,
        AssigneeId = dto.AssigneeId,
        DueDate = dto.DueDate,
        Tags = dto.Tags ?? new List<string>(),
        Status = TaskStatusType.ToDo
    };
    db.Tasks.Add(task);
    await db.SaveChangesAsync();
    return Results.Created($"/api/tasks/{task.Id}", ToDto(task));
});

tasks.MapPut("/{id:guid}", async (Guid id, UpdateTaskDto dto, AppDbContext db) =>
{
    var t = await db.Tasks.FindAsync(id);
    if (t is null) return Results.NotFound();

    t.Title = dto.Title;
    t.Description = dto.Description;
    t.Status = dto.Status;
    t.Priority = dto.Priority;
    t.AssigneeId = dto.AssigneeId;
    t.DueDate = dto.DueDate;
    t.Tags = dto.Tags ?? t.Tags;

    await db.SaveChangesAsync();
    return Results.Ok(ToDto(t));
});

tasks.MapPatch("/{id:guid}/status", async (Guid id, TaskStatusType status, AppDbContext db) =>
{
    var t = await db.Tasks.FindAsync(id);
    if (t is null) return Results.NotFound();

    t.Status = status;
    await db.SaveChangesAsync();
    return Results.Ok(ToDto(t));
});

tasks.MapDelete("/{id:guid}", async (Guid id, AppDbContext db) =>
{
    var t = await db.Tasks.FindAsync(id);
    if (t is null) return Results.NotFound();

    db.Tasks.Remove(t);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// ---------- Projects ----------
var projects = app.MapGroup("/api/projects").WithTags("Projects");

projects.MapGet("/", async (AppDbContext db) =>
{
    var list = await db.Projects.Include(p => p.Tasks).ToListAsync();
    return Results.Ok(list.Select(p => new ProjectDto(p.Id, p.Name, p.Color, p.Tasks.Count)));
});

projects.MapGet("/{id:guid}", async (Guid id, AppDbContext db) =>
{
    var p = await db.Projects.Include(x => x.Tasks).FirstOrDefaultAsync(x => x.Id == id);
    return p is null ? Results.NotFound() : Results.Ok(new ProjectDto(p.Id, p.Name, p.Color, p.Tasks.Count));
});

projects.MapPost("/", async (string name, string color, AppDbContext db) =>
{
    var project = new Project { Name = name, Color = color };
    db.Projects.Add(project);
    await db.SaveChangesAsync();
    return Results.Created($"/api/projects/{project.Id}", new ProjectDto(project.Id, project.Name, project.Color, 0));
});

// ---------- Team ----------
var team = app.MapGroup("/api/team").WithTags("Team");

team.MapGet("/", async (AppDbContext db) =>
{
    var members = await db.TeamMembers.ToListAsync();
    return Results.Ok(members.Select(m => new TeamMemberDto(m.Id, m.Name, m.Initials, m.Role)));
});

// ---------- Dashboard ----------
app.MapGet("/api/dashboard/stats", async (AppDbContext db) =>
{
    var all = await db.Tasks.ToListAsync();
    var now = DateTime.UtcNow;

    var stats = new DashboardStatsDto(
        TotalTasks: all.Count,
        ToDoCount: all.Count(t => t.Status == TaskStatusType.ToDo),
        InProgressCount: all.Count(t => t.Status == TaskStatusType.InProgress),
        InReviewCount: all.Count(t => t.Status == TaskStatusType.InReview),
        DoneCount: all.Count(t => t.Status == TaskStatusType.Done),
        OverdueCount: all.Count(t => t.DueDate is not null && t.DueDate < now && t.Status != TaskStatusType.Done),
        UrgentCount: all.Count(t => t.Priority == TaskPriority.Urgent && t.Status != TaskStatusType.Done)
    );

    return Results.Ok(stats);
}).WithTags("Dashboard");

app.MapGet("/health", () => Results.Ok(new { status = "Healthy", service = "TaskManagement.API" }));

app.Run();

static TaskItemDto ToDto(TaskItem t) => new(
    t.Id, t.Title, t.Description, t.Status, t.Priority, t.ProjectId, t.AssigneeId, t.CreatedAt, t.DueDate, t.Tags
);
