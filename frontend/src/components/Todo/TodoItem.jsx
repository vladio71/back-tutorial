import { useState } from 'react';

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const handleSave = async () => {
    if (!title.trim()) return;
    await onUpdate(todo._id, { title: title.trim() });
    setEditing(false);
  };

  const handleToggle = () => {
    onUpdate(todo._id, { completed: !todo.completed });
  };

  return (
    <div style={styles.item}>
      <input type="checkbox" checked={todo.completed} onChange={handleToggle} />
      {editing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.editInput}
            autoFocus
          />
          <button onClick={handleSave} style={styles.saveBtn}>Save</button>
          <button onClick={() => { setEditing(false); setTitle(todo.title); }} style={styles.cancelBtn}>Cancel</button>
        </>
      ) : (
        <>
          <span style={{ ...styles.title, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#999' : '#000' }}>
            {todo.title}
          </span>
          <button onClick={() => setEditing(true)} style={styles.editBtn}>Edit</button>
          <button onClick={() => onDelete(todo._id)} style={styles.deleteBtn}>Delete</button>
        </>
      )}
    </div>
  );
}

const styles = {
  item: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0', borderBottom: '1px solid #eee' },
  title: { flex: 1, fontSize: 15 },
  editInput: { flex: 1, padding: 6, fontSize: 14, border: '1px solid #ccc', borderRadius: 4 },
  editBtn: { padding: '4px 10px', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  saveBtn: { padding: '4px 10px', background: '#10b981', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  cancelBtn: { padding: '4px 10px', background: '#6b7280', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  deleteBtn: { padding: '4px 10px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
};
