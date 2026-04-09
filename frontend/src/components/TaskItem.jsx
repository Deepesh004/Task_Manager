import { useState, useEffect, useRef } from 'react';

function TaskItem({ task, onUpdate, onDelete }) {

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const inputRef = useRef(null);

  const toggleComplete = () => {
    onUpdate(task.id, { completed: !task.completed });
  };

  const handleEdit = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, { title: editTitle });
      setEditing(false);
    }
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  useEffect(() => {
    if (editing) {
      inputRef.current.focus();
    }
  }, [editing]);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      marginBottom: '0.5rem',
      background: '#f9fafb',
      borderRadius: '8px',
      borderLeft: `4px solid ${task.completed ? '#10b981' : '#3b82f6'}`
    }}>
      
      <button
        onClick={toggleComplete}
        style={{
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          border: `2px solid ${task.completed ? '#10b981' : '#3b82f6'}`,
          background: task.completed ? '#10b981' : 'transparent',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.completed && '✓'}
      </button>
      
      <div style={{ flex: 1 }}>
        {editing ? (
          <input
            ref={inputRef}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEdit();
              if (e.key === 'Escape') {
                setEditTitle(task.title);
                setEditing(false);
              }
            }}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '2px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '1rem'
            }}
            autoFocus
          />
        ) : (
          <div style={{
            textDecoration: task.completed ? 'line-through' : 'none',
            opacity: task.completed ? 0.7 : 1,
            fontSize: '1rem',
            cursor: 'pointer'
          }} onDoubleClick={() => setEditing(true)}>
            {task.title}
          </div>
        )}
        <small style={{ color: '#6b7280' }}>
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </small>
      </div>
      
      {!editing && (
        <button
          onClick={() => setEditing(true)}
          style={{
            padding: '0.25rem 0.5rem',
            background: '#f59e0b',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.75rem'
          }}
          title="Edit task"
        >
          ✏️
        </button>
      )}
      
      <button
        onClick={handleDelete}
        style={{
          padding: '0.5rem 1rem',
          background: '#ef4444',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '0.875rem'
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;

