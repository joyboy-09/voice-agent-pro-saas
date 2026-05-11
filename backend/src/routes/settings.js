const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../data/db');

// GET settings
router.get('/', authenticateToken, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  const { password: _, ...safeUser } = user;
  res.json({ success: true, settings: safeUser });
});

// UPDATE settings
router.put('/', authenticateToken, (req, res) => {
  const idx = db.users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'User not found.' });

  const allowedFields = ['name', 'primaryLanguage', 'secondaryLanguage', 'wakeWord', 'voiceSpeed', 'voicePitch', 'briefingTime', 'theme', 'notificationStyle', 'privacyMode'];
  allowedFields.forEach(field => {
    if (req.body[field] !== undefined) db.users[idx][field] = req.body[field];
  });

  const { password: _, ...safeUser } = db.users[idx];
  res.json({ success: true, message: 'Settings updated!', settings: safeUser });
});

// GET subscription plans
router.get('/plans', (req, res) => {
  res.json({ success: true, data: db.subscriptions });
});

module.exports = router;
