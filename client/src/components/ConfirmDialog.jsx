export default function ConfirmDialog({ task, busy, onConfirm, onCancel }) {
  if (!task) return null;
  return (
    <div className="overlay" onMouseDown={onCancel}>
      <div className="modal modal-small" role="alertdialog" aria-labelledby="confirm-title" onMouseDown={(e) => e.stopPropagation()}>
        <div className="confirm-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4M12 17h.01" /><path d="M10.3 4.7 2.8 18a1.5 1.5 0 0 0 1.3 2.2h15.8a1.5 1.5 0 0 0 1.3-2.2l-7.5-13.3a1.9 1.9 0 0 0-3.4 0Z" /></svg>
        </div>
        <h2 id="confirm-title">Delete this task?</h2>
        <p className="muted">“{task.title}” will be removed permanently. This cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel} disabled={busy}>Keep task</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? 'Deleting…' : 'Delete task'}
          </button>
        </div>
      </div>
    </div>
  );
}
