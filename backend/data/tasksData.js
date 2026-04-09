let tasks = [];
let nextId = 1; // Simple incremental ID for demo (use UUID in prod)

const getAllTasks = () => tasks;

const createTask = (title) => {
  if (!title || title.trim().length === 0) {
    throw new Error('Title is required');
  }
  const task = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };
  tasks.unshift(task); // Add to beginning for newest first
  return task;
};

const getTaskById = (id) => {
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) {
    throw new Error('Task not found');
  }
  return task;
};

const updateTask = (id, updates) => {
  const task = getTaskById(id);
  if (updates.title !== undefined) {
    if (!updates.title || updates.title.trim().length === 0) {
      throw new Error('Title cannot be empty');
    }
    task.title = updates.title.trim();
  }
  if (updates.completed !== undefined) {
    task.completed = updates.completed;
  }
  return task;
};

const deleteTask = (id) => {
  const index = tasks.findIndex(t => t.id === parseInt(id));
  if (index === -1) {
    throw new Error('Task not found');
  }
  tasks.splice(index, 1);
  return { message: 'Task deleted successfully' };
};

module.exports = {
  getAllTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask
};

