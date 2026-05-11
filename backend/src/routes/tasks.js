const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/', authenticateToken, (req, res) => {
  const { status, priority, category } = req.query;
  let tasks = db.tasks.filter(t => t.userId === req.user.id);
  if (status) tasks = tasks.filter(t => t.status === status);
  if (priority) tasks = tasks.filter(t => t.priority === priority);
  if (category) tasks = tasks.filter(t => t.category === category);
  res.json({ success: true, count: tasks.length, data: tasks });
});

router.get('/:id', authenticateToken, (req, res) => {
  const task = db.tasks.find(t => t.id === req.params.id && t.userId === req.user.id);
  if (!task) return res.status(404).json({ error: 'Task not found.' });
  res.json({ success: true, data: task });
});

router.post('/', authenticateToken, (req, res) => {
  const { title, description, priority, dueDate, category, language } = req.body;
  if (!title) return res.status(400).json({ error: 'Task title is required.' });

  const newTask = {
    id: uuidv4(), userId: req.user.id, title, description: description || '',
    priority: priority || 'medium', status: 'pending',
    dueDate: dueDate || null, category: category || 'general',
    language: language || 'EN', createdAt: new Date().toISOString()
  };
  db.tasks.push(newTask);
  res.status(201).json({ success: true, message: 'Task created!', data: newTask });
});

router.put('/:id', authenticateToken, (req, res) => {
  const idx = db.tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found.' });
  db.tasks[idx] = { ...db.tasks[idx], ...req.body, id: req.params.id, userId: req.user.id };
  res.json({ success: true, message: 'Task updated!', data: db.tasks[idx] });
});

router.patch('/:id/complete', authenticateToken, (req, res) => {
  const task = db.tasks.find(t => t.id === req.params.id && t.userId === req.user.id);
  if (!task) return res.status(404).json({ error: 'Task not found.' });
  task.status = task.status === 'completed' ? 'pending' : 'completed';
  task.completedAt = task.status === 'completed' ? new Date().toISOString() : null;
  res.json({ success: true, message: `Task marked as ${task.status}.`, data: task });
});

router.delete('/:id', authenticateToken, (req, res) => {
  const idx = db.tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found.' });
  db.tasks.splice(idx, 1);
  res.json({ success: true, message: 'Task deleted.' });
});

module.exports = router;
