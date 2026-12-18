const LINKS = [
  {
    id: 'dashboard',
    label: 'Overview',
    icon: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
  },
  {
    id: 'tasks',
    label: 'All tasks',
    icon: <><path d="M8 6h13M8 12h13M8 18h13" strokeLinecap="round" /><path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" strokeLinecap="round" strokeLinejoin="round" /></>,
  },
];

export default function Sidebar({ page, onNavigate, onNewTask }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 17.5 9.5 6l4.3 8 2.2-4 4 7.5" />
            <path d="M4 20h16" />
          </svg>
        </span>
        <span><span className="brand-name">DevTrack</span><span className="brand-caption">Workspace</span></span>
      </div>
      <nav className="nav" aria-label="Main">
        <div className="nav-label">Workspace</div>
        {LINKS.map((link) => (
          <button
            key={link.id}
            className={`nav-link ${page === link.id ? 'active' : ''}`}
            aria-current={page === link.id ? 'page' : undefined}
            onClick={() => onNavigate(link.id)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{link.icon}</svg>
            {link.label}
          </button>
        ))}
      </nav>
      <button className="btn btn-primary sidebar-cta" onClick={onNewTask} aria-label="Create a new task">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
        New task
      </button>
    </aside>
  );
}
