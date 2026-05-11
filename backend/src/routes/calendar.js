const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/', authenticateToken, (req, res) => {
  const { date, type } = req.query;
  let events = db.calendarEvents.filter(e => e.userId === req.user.id);
  if (date) events = events.filter(e => e.date === date);
  if (type) events = events.filter(e => e.type === type);
  res.json({ success: true, count: events.length, data: events });
});

router.get('/today', authenticateToken, (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const events = db.calendarEvents.filter(e => e.userId === req.user.id && (e.date === today || e.recurring));
  res.json({ success: true, count: events.length, data: events });
});

router.get('/:id', authenticateToken, (req, res) => {
  const event = db.calendarEvents.find(e => e.id === req.params.id && e.userId === req.user.id);
  if (!event) return res.status(404).json({ error: 'Event not found.' });
  res.json({ success: true, data: event });
});

router.post('/', authenticateToken, (req, res) => {
  const { title, description, startTime, endTime, date, type, recurring, recurrence, language } = req.body;
  if (!title || !startTime || !date) return res.status(400).json({ error: 'Title, date, and start time are required.' });

  const newEvent = {
    id: uuidv4(), userId: req.user.id, title, description: description || '',
    startTime, endTime: endTime || '', date, type: type || 'event',
    recurring: recurring || false, recurrence: recurrence || null,
    language: language || 'EN', createdAt: new Date().toISOString()
  };
  db.calendarEvents.push(newEvent);
  res.status(201).json({ success: true, message: 'Event created!', data: newEvent });
});

router.put('/:id', authenticateToken, (req, res) => {
  const idx = db.calendarEvents.findIndex(e => e.id === req.params.id && e.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Event not found.' });
  db.calendarEvents[idx] = { ...db.calendarEvents[idx], ...req.body, id: req.params.id, userId: req.user.id };
  res.json({ success: true, message: 'Event updated!', data: db.calendarEvents[idx] });
});

router.delete('/:id', authenticateToken, (req, res) => {
  const idx = db.calendarEvents.findIndex(e => e.id === req.params.id && e.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Event not found.' });
  db.calendarEvents.splice(idx, 1);
  res.json({ success: true, message: 'Event deleted.' });
});

module.exports = router;
