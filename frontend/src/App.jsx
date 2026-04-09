import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './api/tasksApi.js';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import './index.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to fetch tasks. Is backend running on port 5000?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (title) => {
    try {
      const newTask = await createTask(title);
      setTasks([newTask, ...tasks]);
    } catch (err) {
      setError('Failed to create task');
      console.error(err);
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const updatedTask = await updateTask(id, updates);
      setTasks(tasks.map(task => task.id === parseInt(id) ? updatedTask : task));
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter(task => task.id !== parseInt(id)));
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  };

  // LocalStorage sync (frontend persist)
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved && tasks.length === 0) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) {
    return <div className="container">
      <h1>Task Manager</h1>
      <div className="loading">Loading tasks...</div>
    </div>;
  }

  // Filter logic
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="container">
      <h1>Task Manager</h1>
      
      {error && <div className="error">{error}</div>}
      
      <TaskForm onCreate={handleCreate} />
      
      {/* Stats */}
      {tasks.length > 0 && (
        <div className="stats">
          <span>{completedCount} completed of {totalCount} tasks</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter-select">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      )}
      
      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-state">
            {filter === 'active' ? 'No active tasks!' : 
             filter === 'completed' ? 'No completed tasks!' : 
             'No tasks yet. Add one above!'}
          </p>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;

