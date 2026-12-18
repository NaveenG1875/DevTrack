import { useCallback, useState } from 'react';
import Sidebar from './components/Sidebar';
import TaskModal from './components/TaskModal';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import { createTask, deleteTask, updateTask } from './services/taskService';
import { getErrorMessage } from './services/api';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [version, setVersion] = useState(0); // bump to make pages reload their data
  const [modal, setModal] = useState({ open: false, task: null });
  const [modalError, setModalError] = useState('');
  const [saving, setSaving] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const reload = () => setVersion((v) => v + 1);
  const notify = (type, message) => setToast({ type, message });
  const closeToast = useCallback(() => setToast(null), []);

  const openModal = (task = null) => {
    setModalError('');
    setModal({ open: true, task });
  };
  const closeModal = useCallback(() => setModal({ open: false, task: null }), []);

  const handleSave = async (values) => {
    setSaving(true);
    setModalError('');
    try {
      if (modal.task) {
        await updateTask(modal.task._id, values);
        notify('success', 'Task updated');
      } else {
        await createTask(values);
        notify('success', 'Task created');
      }
      closeModal();
      reload();
    } catch (err) {
      setModalError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      await updateTask(task._id, { status });
      notify('success', `Marked as ${status}`);
      reload();
    } catch (err) {
      notify('error', getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(taskToDelete._id);
      notify('success', 'Task deleted');
      setTaskToDelete(null);
    } catch (err) {
      notify('error', getErrorMessage(err));
    } finally {
      setDeleting(false);
      reload(); // also refreshes if the task was already gone
    }
  };

  const handlers = {
    version,
    onNewTask: () => openModal(),
    onEdit: openModal,
    onDelete: setTaskToDelete,
    onStatusChange: handleStatusChange,
  };

  return (
    <div className="layout">
      <Sidebar page={page} onNavigate={setPage} onNewTask={() => openModal()} />
      <main className="content">
        {page === 'dashboard' ? <Dashboard {...handlers} onViewAll={() => setPage('tasks')} /> : <Tasks {...handlers} />}
      </main>
      <TaskModal open={modal.open} task={modal.task} saving={saving} error={modalError} onSave={handleSave} onClose={closeModal} />
      <ConfirmDialog task={taskToDelete} busy={deleting} onConfirm={handleDelete} onCancel={() => setTaskToDelete(null)} />
      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}
