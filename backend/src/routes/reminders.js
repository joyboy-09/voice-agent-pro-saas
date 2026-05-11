const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../data/db');
const { v4: uuidv4 } = require('uuid');

// GET all reminders
router.get('/', authenticateToken, (req, res) => {
  const reminders = db.reminders.filter(r => r.userId === req.user.id);
  res.json({ success: true, count: reminders.length, data: reminders });
});

// GET single reminder
router.get('/:id', authenticateToken, (req, res) => {
  const reminder = db.reminders.find(r => r.id === req.params.id && r.userId === req.user.id);
  if (!reminder) return res.status(404).json({ error: 'Reminder not found.' });
  res.json({ success: true, data: reminder });
});

// CREATE reminder
router.post('/', authenticateToken, (req, res) => {
  const { title, description, time, frequency, type, priority, language } = req.body;
  if (!title || !time) return res.status(400).json({ error: 'Title and time are required.' });

  const newReminder = {
    id: uuidv4(), userId: req.user.id, title, description: description || '',
    time, frequency: frequency || 'once', type: type || 'general',
    priority: priority || 'medium', language: language || 'EN',
    active: true, createdAt: new Date().toISOString()
  };
  db.reminders.push(newReminder);
  res.status(201).json({ success: true, message: 'Reminder created!', data: newReminder });
});

// UPDATE reminder
router.put('/:id', authenticateToken, (req, res) => {
  const idx = db.reminders.findIndex(r => r.id === req.params.id && r.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Reminder not found.' });

  db.reminders[idx] = { ...db.reminders[idx], ...req.body, id: req.params.id, userId: req.user.id };
  res.json({ success: true, message: 'Reminder updated!', data: db.reminders[idx] });
});

// DELETE reminder
router.delete('/:id', authenticateToken, (req, res) => {
  const idx = db.reminders.findIndex(r => r.id === req.params.id && r.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Reminder not found.' });

  db.reminders.splice(idx, 1);
  res.json({ success: true, message: 'Reminder deleted.' });
});

// TOGGLE active status
router.patch('/:id/toggle', authenticateToken, (req, res) => {
  const reminder = db.reminders.find(r => r.id === req.params.id && r.userId === req.user.id);
  if (!reminder) return res.status(404).json({ error: 'Reminder not found.' });

  reminder.active = !reminder.active;
  res.json({ success: true, message: `Reminder ${reminder.active ? 'activated' : 'deactivated'}.`, data: reminder });
});

module.exports = router;
