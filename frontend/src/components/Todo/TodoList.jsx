import { useEffect, useState } from 'react';
import * as todosApi from '../../api/todos.js';
import { useAuth } from '../../context/AuthContext.jsx';
import TodoForm from './TodoForm.jsx';
import TodoItem from './TodoItem.jsx';

export default function TodoList() {
  const { logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    todosApi.fetchTodos()
      .then(({ data }) => setTodos(data))
      .catch(() => setError('Failed to load todos'));
  }, []);

  const handleAdd = async (title) => {
    try {
      const { data } = await todosApi.createTodo(title);
      setTodos((prev) => [data, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add todo');
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const { data } = await todosApi.updateTodo(id, updates);
      setTodos((prev) => prev.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update todo');
    }
  };

  const handleDelete = async (id) => {
    try {
      await todosApi.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete todo');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>My Todos</h2>
        <button onClick={logout} style={styles.logoutBtn}>Logout</button>
      </div>
      {error && <p style={styles.error}>{error}</p>}
      <TodoForm onAdd={handleAdd} />
      {todos.length === 0 ? (
        <p style={{ color: '#999', textAlign: 'center' }}>No todos yet. Add one!</p>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo._id} todo={todo} onUpdate={handleUpdate} onDelete={handleDelete} />
        ))
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 600, margin: '40px auto', padding: '0 16px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  logoutBtn: { padding: '6px 14px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  error: { color: 'red', marginBottom: 12 },
};
