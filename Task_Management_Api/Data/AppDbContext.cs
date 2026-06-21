using Microsoft.EntityFrameworkCore;
using TaskManagement.API.Models;

namespace TaskManagement.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Project> Projects => Set<Project>();
    public DbSet<TaskItem> Tasks => Set<TaskItem>();
    public DbSet<TeamMember> TeamMembers => Set<TeamMember>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TaskItem>()
            .Property(t => t.Tags)
            .HasConversion(
                v => string.Join(',', v),
                v => v.Split(',', StringSplitOptions.RemoveEmptyEntries).ToList());

        var websiteProjectId = Guid.Parse("11111111-1111-1111-1111-111111111111");
        var mobileProjectId = Guid.Parse("22222222-2222-2222-2222-222222222222");
        var marketingProjectId = Guid.Parse("33333333-3333-3333-3333-333333333333");

        modelBuilder.Entity<Project>().HasData(
            new Project { Id = websiteProjectId, Name = "Website Redesign", Color = "#FF6B4A" },
            new Project { Id = mobileProjectId, Name = "Mobile App", Color = "#2F9E8F" },
            new Project { Id = marketingProjectId, Name = "Q3 Marketing Campaign", Color = "#6C63FF" }
        );

        var ava = Guid.Parse("11111111-1111-1111-1111-111111111111");
        var noah = Guid.Parse("22222222-2222-2222-2222-222222222222");
        var mia = Guid.Parse("33333333-3333-3333-3333-333333333333");
        var leo = Guid.Parse("44444444-4444-4444-4444-444444444444");

        modelBuilder.Entity<TeamMember>().HasData(
            new TeamMember { Id = ava, Name = "Ava Chen", Initials = "AC", Role = "Product Designer" },
            new TeamMember { Id = noah, Name = "Noah Patel", Initials = "NP", Role = "Frontend Engineer" },
            new TeamMember { Id = mia, Name = "Mia Torres", Initials = "MT", Role = "Backend Engineer" },
            new TeamMember { Id = leo, Name = "Leo Kim", Initials = "LK", Role = "Marketing Lead" }
        );

        var now = new DateTime(2026, 6, 21, 0, 0, 0, DateTimeKind.Utc);

        modelBuilder.Entity<TaskItem>().HasData(
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Design new landing page hero", Description = "Explore three directions for the hero section and pick one for dev handoff.",
                Status = TaskStatusType.InProgress, Priority = TaskPriority.High, ProjectId = websiteProjectId,
                AssigneeId = ava, CreatedAt = now.AddDays(-6), DueDate = now.AddDays(2)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Set up CI/CD pipeline", Description = "Automate build and deploy to staging on every merge to main.",
                Status = TaskStatusType.ToDo, Priority = TaskPriority.Medium, ProjectId = websiteProjectId,
                AssigneeId = noah, CreatedAt = now.AddDays(-3), DueDate = now.AddDays(5)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Fix checkout page layout bug", Description = "Cart summary overlaps the payment form on smaller viewports.",
                Status = TaskStatusType.InReview, Priority = TaskPriority.Urgent, ProjectId = websiteProjectId,
                AssigneeId = noah, CreatedAt = now.AddDays(-2), DueDate = now.AddDays(-1)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Write API docs for v1 endpoints", Description = "Document auth, tasks, and projects endpoints for the public API.",
                Status = TaskStatusType.Done, Priority = TaskPriority.Low, ProjectId = websiteProjectId,
                AssigneeId = mia, CreatedAt = now.AddDays(-10), DueDate = now.AddDays(-4)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Implement push notifications", Description = "Add support for task reminders and due-date alerts on iOS and Android.",
                Status = TaskStatusType.InProgress, Priority = TaskPriority.High, ProjectId = mobileProjectId,
                AssigneeId = mia, CreatedAt = now.AddDays(-5), DueDate = now.AddDays(3)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Onboarding flow wireframes", Description = "First-run experience for new users, including permission prompts.",
                Status = TaskStatusType.ToDo, Priority = TaskPriority.Medium, ProjectId = mobileProjectId,
                AssigneeId = ava, CreatedAt = now.AddDays(-1), DueDate = now.AddDays(7)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Crash on app launch (Android 12)", Description = "Reported by several beta testers on Android 12 devices only.",
                Status = TaskStatusType.InReview, Priority = TaskPriority.Urgent, ProjectId = mobileProjectId,
                AssigneeId = noah, CreatedAt = now.AddDays(-1), DueDate = now
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Draft social media calendar", Description = "Plan posts across channels for the Q3 product launch.",
                Status = TaskStatusType.InProgress, Priority = TaskPriority.Medium, ProjectId = marketingProjectId,
                AssigneeId = leo, CreatedAt = now.AddDays(-4), DueDate = now.AddDays(4)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Finalize launch email copy", Description = "Three rounds of edits with legal and brand review still needed.",
                Status = TaskStatusType.ToDo, Priority = TaskPriority.High, ProjectId = marketingProjectId,
                AssigneeId = leo, CreatedAt = now.AddDays(-2), DueDate = now.AddDays(1)
            },
            new TaskItem
            {
                Id = Guid.NewGuid(), Title = "Analyze last campaign performance", Description = "Pull CTR, conversion, and spend data from the spring campaign.",
                Status = TaskStatusType.Done, Priority = TaskPriority.Low, ProjectId = marketingProjectId,
                AssigneeId = leo, CreatedAt = now.AddDays(-12), DueDate = now.AddDays(-6)
            }
        );
    }
}
