export default function ConfirmDialog({ task, busy, onConfirm, onCancel }) {
  if (!task) return null;
  return (
    <div className="overlay" onMouseDown={onCancel}>
      <div className="modal modal-small" role="alertdialog" aria-labelledby="confirm-title" onMouseDown={(e) => e.stopPropagation()}>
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
