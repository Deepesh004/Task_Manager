const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask
} = require('../data/tasksData');

// GET /tasks
router.get('/', (req, res) => {
  try {
    const tasks = getAllTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /tasks
router.post('/', (req, res) => {
  try {
    const { title } = req.body;
    const task = createTask(title);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PATCH /tasks/:id
router.patch('/:id', (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    const task = updateTask(id, updates);
    res.json(task);
  } catch (error) {
    if (error.message === 'Task not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(400).json({ error: error.message });
  }
});

// DELETE /tasks/:id
router.delete('/:id', (req, res) => {
  try {
    const id = req.params.id;
    const result = deleteTask(id);
    res.json(result);
  } catch (error) {
    if (error.message === 'Task not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

