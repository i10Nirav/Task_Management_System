import { priorityMeta, projects } from '../data/dummyData.js'

export default function TaskCard({ task }) {
  const project = projects.find((p) => p.id === task.projectId)
  const priority = priorityMeta[task.priority]
  const isOverdue = task.status !== 'done' && new Date(task.dueDate) < new Date('2026-06-21')

  return (
    <div className="task-card" style={{ '--card-accent': priority.color }}>
      <div className="task-card-top">
        <span className="task-id">{task.id}</span>
        <span className="priority-pill" style={{ background: priority.color }}>
          {priority.label}
        </span>
      </div>

      <h4 className="task-title">{task.title}</h4>
      <p className="task-desc">{task.description}</p>

      {task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag) => (
            <span className="task-tag" key={tag}>#{tag}</span>
          ))}
        </div>
      )}

      <div className="task-card-footer">
        <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
          {isOverdue ? 'overdue · ' : 'due '}
          {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
        {project && (
          <span className="project-tag">
            <span className="project-dot" style={{ background: project.color }} />
            {project.name}
          </span>
        )}
      </div>
    </div>
  )
}
