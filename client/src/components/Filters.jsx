import { PRIORITIES, STATUSES } from '../constants';

export default function Filters({ filters, onChange, onClear }) {
  const set = (field) => (e) => onChange({ ...filters, [field]: e.target.value });
  const active = filters.search || filters.status || filters.priority;
  return (
    <div className="filters">
      <div className="search-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" strokeLinecap="round" /></svg>
        <input
          type="search"
          className="search"
          placeholder="Search your tasks..."
          aria-label="Search tasks by title"
          value={filters.search}
          onChange={set('search')}
        />
      </div>
      <select aria-label="Filter by status" value={filters.status} onChange={set('status')}>
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select aria-label="Filter by priority" value={filters.priority} onChange={set('priority')}>
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
      </select>
      {active && <button className="btn btn-ghost" onClick={onClear}>Clear filters</button>}
    </div>
  );
}
