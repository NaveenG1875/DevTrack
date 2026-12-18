const LINKS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'tasks', label: 'All tasks' },
];

export default function Sidebar({ page, onNavigate, onNewTask }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">D</span>
        <span className="brand-name">DevTrack</span>
      </div>
      <nav className="nav" aria-label="Main">
        {LINKS.map((link) => (
          <button
            key={link.id}
            className={`nav-link ${page === link.id ? 'active' : ''}`}
            aria-current={page === link.id ? 'page' : undefined}
            onClick={() => onNavigate(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>
      <button className="btn btn-primary sidebar-cta" onClick={onNewTask}>
        New task
      </button>
    </aside>
  );
}
