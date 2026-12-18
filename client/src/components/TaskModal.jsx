import { useEffect, useState } from 'react';
import { PRIORITIES, STATUSES, toDateInputValue } from '../constants';

const EMPTY = { title: '', description: '', priority: 'Medium', status: 'Pending', dueDate: '' };

// Used for both creating (task = null) and editing.
export default function TaskModal({ open, task, saving, error, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [fieldError, setFieldError] = useState('');

  useEffect(() => {
    if (!open) return;
    setFieldError('');
    setForm(task ? { ...task, description: task.description || '', dueDate: toDateInputValue(task.dueDate) } : EMPTY);
  }, [open, task]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (title.length < 3) {
      setFieldError('Title must be at least 3 characters.');
      return;
    }
    setFieldError('');
    onSave({
      title,
      description: form.description.trim(),
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate || null,
    });
  };

  return (
    <div className="overlay" onMouseDown={onClose}>
      <form className="modal" onSubmit={submit} onMouseDown={(e) => e.stopPropagation()} noValidate aria-labelledby="task-modal-title">
        <div className="modal-heading">
          <div>
            <h2 id="task-modal-title">{task ? 'Edit task' : 'Create a task'}</h2>
            <p>{task ? 'Update the details and keep your work on track.' : 'Capture the next thing you want to ship.'}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} disabled={saving} aria-label="Close dialog">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
          </button>
        </div>

        <label className="field">
          <span>Title</span>
          <input value={form.title} onChange={update('title')} maxLength={100} placeholder="e.g. Fix login redirect bug" autoFocus aria-invalid={Boolean(fieldError)} aria-describedby={fieldError ? 'task-title-error' : undefined} />
        </label>
        {fieldError && <p id="task-title-error" className="field-error" role="alert">{fieldError}</p>}

        <label className="field">
          <span>Description</span>
          <textarea value={form.description} onChange={update('description')} maxLength={500} rows={3} placeholder="What needs to happen?" />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Priority</span>
            <select value={form.priority} onChange={update('priority')}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Status</span>
            <select value={form.status} onChange={update('status')}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Due date</span>
            <input type="date" value={form.dueDate} onChange={update('dueDate')} />
          </label>
        </div>

        {error && <p className="field-error" role="alert">{error}</p>}

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : task ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </form>
    </div>
  );
}
