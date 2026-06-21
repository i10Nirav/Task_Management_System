import TaskCard from './TaskCard.jsx'
import { statusMeta } from '../data/dummyData.js'

const COLUMNS = ['todo', 'in-progress', 'in-review', 'done']

export default function KanbanBoard({ tasks }) {
  return (
    <div className="board">
      {COLUMNS.map((statusKey) => {
        const meta = statusMeta[statusKey]
        const columnTasks = tasks.filter((t) => t.status === statusKey)
        return (
          <div className="column" key={statusKey}>
            <div className="column-header">
              <span className="column-title">
                <span className="nav-dot" style={{ background: meta.color }} />
                {meta.label}
              </span>
              <span className="column-count">{columnTasks.length}</span>
            </div>
            <div className="card-stack">
              {columnTasks.map((task) => (
                <TaskCard task={task} key={task.id} />
              ))}
              {columnTasks.length === 0 && (
                <p style={{ fontSize: 12.5, color: 'var(--muted)', padding: '8px 4px' }}>
                  Nothing here yet.
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
