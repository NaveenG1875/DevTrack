import { useCallback, useEffect, useState } from 'react';
import Filters from '../components/Filters';
import TaskList from '../components/TaskList';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { fetchTasks } from '../services/taskService';
import { getErrorMessage } from '../services/api';

const NO_FILTERS = { search: '', status: '', priority: '' };

export default function Tasks({ version, onNewTask, ...handlers }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setTasks(await fetchTasks(filters));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Wait 300ms after typing stops so we don't call the API on every keystroke.
  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load, version]);

  const hasFilters = Boolean(filters.search || filters.status || filters.priority);

  return (
    <>
      <header className="page-header">
        <div>
          <h1>All tasks</h1>
          <p className="muted">Search, filter and update every task.</p>
        </div>
        <button className="btn btn-primary" onClick={onNewTask}>New task</button>
      </header>

      <Filters filters={filters} onChange={setFilters} onClear={() => setFilters(NO_FILTERS)} />

      {loading ? (
        <Spinner label="Loading tasks…" />
      ) : error ? (
        <ErrorMessage message={error} onRetry={load} />
      ) : tasks.length === 0 ? (
        hasFilters ? (
          <EmptyState title="No matching tasks" message="Try a different search or clear the filters." actionLabel="Clear filters" onAction={() => setFilters(NO_FILTERS)} />
        ) : (
          <EmptyState title="No tasks yet" message="Add your first task to start tracking what you need to ship." actionLabel="Create your first task" onAction={onNewTask} />
        )
      ) : (
        <TaskList tasks={tasks} {...handlers} />
      )}
    </>
  );
}
