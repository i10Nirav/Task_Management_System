import { projects, team } from '../data/dummyData.js'

export default function Sidebar({ activeProjectId, onSelectProject }) {
  return (
    <aside className="sidebar">
      <div>
        <div className="brand">
          <span className="brand-mark" />
          <span className="brand-name">Ledger</span>
        </div>
        <div className="brand-sub">Task Workboard</div>
      </div>

      <div>
        <div className="nav-section-label">Projects</div>
        <ul className="nav-list">
          <li
            className={`nav-item ${activeProjectId === 'all' ? 'active' : ''}`}
            onClick={() => onSelectProject('all')}
          >
            <span className="nav-dot" style={{ background: '#fff' }} />
            All tasks
          </li>
          {projects.map((p) => (
            <li
              key={p.id}
              className={`nav-item ${activeProjectId === p.id ? 'active' : ''}`}
              onClick={() => onSelectProject(p.id)}
            >
              <span className="nav-dot" style={{ background: p.color }} />
              {p.name}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="nav-section-label">Team</div>
        <div className="team-list">
          {team.map((m) => (
            <div className="team-row" key={m.id}>
              <span className="avatar">{m.initials}</span>
              <div>
                <div>{m.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">v1.0 · sample data</div>
    </aside>
  )
}
