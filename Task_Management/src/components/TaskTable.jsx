import { statusMeta, priorityMeta, projects, team } from '../data/dummyData.js'

export default function TaskTable({ tasks }) {
  return (
    <table className="task-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Status</th>
          <th>Priority</th>
          <th>Project</th>
          <th>Assignee</th>
          <th>Due</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => {
          const status = statusMeta[task.status]
          const priority = priorityMeta[task.priority]
          const project = projects.find((p) => p.id === task.projectId)
          const assignee = team.find((m) => m.id === task.assigneeId)

          return (
            <tr key={task.id}>
              <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>{task.id}</td>
              <td style={{ fontWeight: 600 }}>{task.title}</td>
              <td>
                <span className="status-pill" style={{ background: status.color }}>
                  {status.label}
                </span>
              </td>
              <td>
                <span className="status-pill" style={{ background: priority.color }}>
                  {priority.label}
                </span>
              </td>
              <td>{project?.name}</td>
              <td>{assignee?.name}</td>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
                {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
