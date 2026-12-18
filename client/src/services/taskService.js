import api from './api';

export const fetchTasks = async (filters = {}) => {
  const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
  const { data } = await api.get('/tasks', { params });
  return data.data;
};

export const createTask = async (task) => (await api.post('/tasks', task)).data.data;

export const updateTask = async (id, changes) => (await api.put(`/tasks/${id}`, changes)).data.data;

export const deleteTask = async (id) => {
  await api.delete(`/tasks/${id}`);
};
