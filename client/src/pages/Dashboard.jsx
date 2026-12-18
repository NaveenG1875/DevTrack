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
          <h1>Dashboard</h1>
          <p className="muted">Where your work stands right now.</p>
        </div>
        <button className="btn btn-primary" onClick={onNewTask}>New task</button>
      </header>

      <section className="stats" aria-label="Task summary">
        <StatCard label="Total tasks" value={tasks.length} tone="total" />
        <StatCard label="Pending" value={count('Pending')} tone="pending" />
        <StatCard label="In progress" value={count('In Progress')} tone="progress" />
        <StatCard label="Completed" value={count('Completed')} tone="done" />
      </section>

      <section>
        <div className="section-head">
          <h2>Recently added</h2>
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
