export default function StatStrip({ tasks }) {
  const now = new Date('2026-06-21')

  const total = tasks.length
  const todo = tasks.filter((t) => t.status === 'todo').length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const overdue = tasks.filter(
    (t) => t.status !== 'done' && new Date(t.dueDate) < now
  ).length
  const urgent = tasks.filter((t) => t.priority === 'urgent' && t.status !== 'done').length

  const stats = [
    { label: 'Total tasks', value: total, color: '#1B2128', tag: 'ALL' },
    { label: 'To do', value: todo, color: '#8A95A1', tag: 'QUEUE' },
    { label: 'In progress', value: inProgress, color: '#3B82C4', tag: 'ACTIVE' },
    { label: 'Overdue', value: overdue, color: '#E2533D', tag: 'WATCH' },
    { label: 'Urgent open', value: urgent, color: '#E8A33D', tag: 'PRIORITY' },
  ]

  return (
    <div className="stat-strip">
      {stats.map((s) => (
        <div className="stat-card" key={s.label} style={{ '--stat-color': s.color }}>
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">
            <span>{s.label}</span>
            <span className="stat-tag">{s.tag}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
