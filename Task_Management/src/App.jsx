import { useMemo, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import StatStrip from './components/StatStrip.jsx'
import KanbanBoard from './components/KanbanBoard.jsx'
import TaskTable from './components/TaskTable.jsx'
import { tasks as allTasks, priorityMeta } from './data/dummyData.js'

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [view, setView] = useState('board')

  const filteredTasks = useMemo(() => {
    return allTasks.filter((t) => {
      const projectMatch = activeProjectId === 'all' || t.projectId === activeProjectId
      const priorityMatch = priorityFilter === 'all' || t.priority === priorityFilter
      return projectMatch && priorityMatch
    })
  }, [activeProjectId, priorityFilter])

  const todayLabel = new Date('2026-06-21').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  })

  return (
    <div className="app-shell">
      <Sidebar activeProjectId={activeProjectId} onSelectProject={setActiveProjectId} />

      <main className="main">
        <div className="page-header">
          <div>
            <h1 className="page-title">Workboard</h1>
            <p className="page-sub">Everything your team is tracking, in one ledger.</p>
          </div>
          <div className="date-stamp">{todayLabel}</div>
        </div>

        <StatStrip tasks={allTasks} />

        <div className="toolbar">
          <div className="filter-group">
            <button
              className={`filter-chip ${priorityFilter === 'all' ? 'active' : ''}`}
              onClick={() => setPriorityFilter('all')}
            >
              All priorities
            </button>
            {Object.entries(priorityMeta).map(([key, meta]) => (
              <button
                key={key}
                className={`filter-chip ${priorityFilter === key ? 'active' : ''}`}
                onClick={() => setPriorityFilter(key)}
              >
                {meta.label}
              </button>
            ))}
          </div>

          <div className="view-toggle">
            <button className={view === 'board' ? 'active' : ''} onClick={() => setView('board')}>
              Board
            </button>
            <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>
              List
            </button>
          </div>
        </div>

        {view === 'board' ? <KanbanBoard tasks={filteredTasks} /> : <TaskTable tasks={filteredTasks} />}
      </main>
    </div>
  )
}
