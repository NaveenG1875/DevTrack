export const STATUSES = ['Pending', 'In Progress', 'Completed'];
export const PRIORITIES = ['Low', 'Medium', 'High'];

export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
    : 'No due date';

// <input type="date"> needs YYYY-MM-DD
export const toDateInputValue = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '');

export const isOverdue = (task) =>
  Boolean(task.dueDate) && task.status !== 'Completed' && new Date(task.dueDate) < new Date(new Date().toDateString());
