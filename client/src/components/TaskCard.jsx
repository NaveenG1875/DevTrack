import Badge from './Badge';
import { STATUSES, formatDate, isOverdue } from '../constants';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const overdue = isOverdue(task);
  return (
    <li className={`task priority-${task.priority.toLowerCase()} ${task.status === 'Completed' ? 'is-done' : ''}`}>
      <div className="task-main">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="task-meta">
          <Badge kind="priority" value={task.priority} />
          <Badge kind="status" value={task.status} />
          <span className={overdue ? 'due overdue' : 'due'}>
            {overdue ? 'Overdue: ' : 'Due: '}
            {formatDate(task.dueDate)}
          </span>
        </div>
      </div>
      <div className="task-actions">
        <select
          aria-label={`Change status of ${task.title}`}
          value={task.status}
          onChange={(e) => onStatusChange(task, e.target.value)}
        >
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-ghost" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-ghost btn-danger-text" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </li>
  );
}
