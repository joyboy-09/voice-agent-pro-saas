const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/', authenticateToken, (req, res) => {
  const calls = db.calls.filter(c => c.userId === req.user.id);
  res.json({ success: true, count: calls.length, data: calls });
});

router.get('/:id', authenticateToken, (req, res) => {
  const call = db.calls.find(c => c.id === req.params.id && c.userId === req.user.id);
  if (!call) return res.status(404).json({ error: 'Call not found.' });
  res.json({ success: true, data: call });
});

router.post('/', authenticateToken, (req, res) => {
  const { contactName, contactNumber, scheduledTime, scheduledDate, frequency, day, notes, language } = req.body;
  if (!contactName || !scheduledTime) return res.status(400).json({ error: 'Contact name and scheduled time are required.' });

  const newCall = {
    id: uuidv4(), userId: req.user.id, contactName, contactNumber: contactNumber || '',
    scheduledTime, scheduledDate: scheduledDate || new Date().toISOString().split('T')[0],
    frequency: frequency || 'once', day: day || null,
    status: 'scheduled', notes: notes || '', language: language || 'EN',
    createdAt: new Date().toISOString()
  };
  db.calls.push(newCall);
  res.status(201).json({ success: true, message: 'Call scheduled!', data: newCall });
});

router.put('/:id', authenticateToken, (req, res) => {
  const idx = db.calls.findIndex(c => c.id === req.params.id && c.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Call not found.' });
  db.calls[idx] = { ...db.calls[idx], ...req.body, id: req.params.id, userId: req.user.id };
  res.json({ success: true, message: 'Call updated!', data: db.calls[idx] });
});

router.delete('/:id', authenticateToken, (req, res) => {
  const idx = db.calls.findIndex(c => c.id === req.params.id && c.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Call not found.' });
  db.calls.splice(idx, 1);
  res.json({ success: true, message: 'Call cancelled.' });
});

router.patch('/:id/status', authenticateToken, (req, res) => {
  const call = db.calls.find(c => c.id === req.params.id && c.userId === req.user.id);
  if (!call) return res.status(404).json({ error: 'Call not found.' });
  call.status = req.body.status || call.status;
  res.json({ success: true, message: 'Call status updated.', data: call });
});

module.exports = router;
