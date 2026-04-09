import { useState } from 'react';

function TaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      setSubmitting(true);
      onCreate(title);
      setTitle('');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" style={{
      marginBottom: '2rem',
      display: 'flex',
      gap: '1rem'
    }}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title..."
        style={{
          flex: 1,
          padding: '0.75rem 1rem',
          border: '2px solid #e5e7eb',
          borderRadius: '8px',
          fontSize: '1rem'
        }}
        disabled={submitting}
      />
      <button
        type="submit"
        disabled={!title.trim() || submitting}
        style={{
          padding: '0.75rem 1.5rem',
          background: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          cursor: 'pointer',
          fontWeight: '500'
        }}
      >
        {submitting ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}

export default TaskForm;

