const ICONS = {
  total: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 9h8M8 13h8M8 17h4" strokeLinecap="round" /></>,
  pending: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 1.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  progress: <><path d="M4 18V6M4 18h16" strokeLinecap="round" /><path d="m7 14 4-4 3 2 5-6" strokeLinecap="round" strokeLinejoin="round" /></>,
  done: <><circle cx="12" cy="12" r="8" /><path d="m8.5 12 2.3 2.3 4.7-5" strokeLinecap="round" strokeLinejoin="round" /></>,
};

export default function StatCard({ label, value, tone }) {
  return (
    <div className={`stat-card stat-${tone}`}>
      <div className="stat-top">
        <div className="stat-label">{label}</div>
        <span className="stat-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{ICONS[tone]}</svg>
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-footnote">{tone === 'done' ? 'Shipped and completed' : tone === 'progress' ? 'Currently in motion' : tone === 'pending' ? 'Ready when you are' : 'Across your workspace'}</div>
    </div>
  );
}
