import api from './axios.js';

export const fetchTodos = () => api.get('/todos');

export const createTodo = (title) => api.post('/todos', { title });

export const updateTodo = (id, data) => api.put(`/todos/${id}`, data);

export const deleteTodo = (id) => api.delete(`/todos/${id}`);
