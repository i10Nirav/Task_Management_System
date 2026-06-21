using TaskManagement.API.Models;

namespace TaskManagement.API.Models;

public record TaskItemDto(
    Guid Id,
    string Title,
    string Description,
    TaskStatusType Status,
    TaskPriority Priority,
    Guid ProjectId,
    Guid? AssigneeId,
    DateTime CreatedAt,
    DateTime? DueDate,
    List<string> Tags
);

public record CreateTaskDto(
    string Title,
    string Description,
    TaskPriority Priority,
    Guid ProjectId,
    Guid? AssigneeId,
    DateTime? DueDate,
    List<string>? Tags
);

public record UpdateTaskDto(
    string Title,
    string Description,
    TaskStatusType Status,
    TaskPriority Priority,
    Guid? AssigneeId,
    DateTime? DueDate,
    List<string>? Tags
);

public record ProjectDto(Guid Id, string Name, string Color, int TaskCount);

public record TeamMemberDto(Guid Id, string Name, string Initials, string Role);

public record DashboardStatsDto(
    int TotalTasks,
    int ToDoCount,
    int InProgressCount,
    int InReviewCount,
    int DoneCount,
    int OverdueCount,
    int UrgentCount
);
