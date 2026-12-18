import { useCallback, useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { fetchTasks } from '../services/taskService';
import { getErrorMessage } from '../services/api';

export default function Dashboard({ version, onNewTask, onViewAll, ...handlers }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setTasks(await fetchTasks());
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load, version]);

  if (loading) return <Spinner label="Loading dashboard…" />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;

  const count = (status) => tasks.filter((t) => t.status === status).length;
  const recent = tasks.slice(0, 5); // API returns newest first

  return (
    <>
      <header className="page-header">
        <div>
          <div className="eyebrow">Your workspace</div>
          <h1>Dashboard</h1>
          <p className="muted">A clear view of what you’re working on.</p>
        </div>
        <button className="btn btn-primary" onClick={onNewTask}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
          New task
        </button>
      </header>

      <section className="stats" aria-label="Task summary">
        <StatCard label="Total tasks" value={tasks.length} tone="total" />
        <StatCard label="Pending" value={count('Pending')} tone="pending" />
        <StatCard label="In progress" value={count('In Progress')} tone="progress" />
        <StatCard label="Completed" value={count('Completed')} tone="done" />
      </section>

      <section className="progress-panel" aria-label="Task completion progress">
        <div>
          <div className="progress-copy">
            <strong>Completion progress</strong>
            <span>{count('Completed')} of {tasks.length} tasks completed</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Task completion"
            aria-valuemin="0"
            aria-valuemax={tasks.length || 1}
            aria-valuenow={count('Completed')}
          >
            <div className="progress-fill" style={{ width: `${tasks.length ? (count('Completed') / tasks.length) * 100 : 0}%` }} />
          </div>
        </div>
        <div className="progress-percent">{tasks.length ? Math.round((count('Completed') / tasks.length) * 100) : 0}%</div>
      </section>

      <section>
        <div className="section-head">
          <div className="section-title"><h2>Recently added</h2><span className="muted">The latest tasks in your workspace</span></div>
          {tasks.length > 5 && <button className="btn btn-ghost" onClick={onViewAll}>View all {tasks.length} tasks</button>}
        </div>
        {recent.length === 0 ? (
          <EmptyState
            title="No tasks yet"
            message="Add your first task to start tracking what you need to ship."
            actionLabel="Create your first task"
            onAction={onNewTask}
          />
        ) : (
          <TaskList tasks={recent} {...handlers} />
        )}
      </section>
    </>
  );
}
