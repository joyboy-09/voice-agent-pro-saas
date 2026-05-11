const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../data/db');
const { v4: uuidv4 } = require('uuid');

router.get('/', authenticateToken, (req, res) => {
  const { category, search } = req.query;
  let notes = db.notes.filter(n => n.userId === req.user.id);
  if (category) notes = notes.filter(n => n.category === category);
  if (search) notes = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );
  res.json({ success: true, count: notes.length, data: notes });
});

router.get('/:id', authenticateToken, (req, res) => {
  const note = db.notes.find(n => n.id === req.params.id && n.userId === req.user.id);
  if (!note) return res.status(404).json({ error: 'Note not found.' });
  res.json({ success: true, data: note });
});

router.post('/', authenticateToken, (req, res) => {
  const { title, content, category, tags, language } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Title and content are required.' });

  const newNote = {
    id: uuidv4(), userId: req.user.id, title, content,
    category: category || 'general', tags: tags || [],
    language: language || 'EN', createdAt: new Date().toISOString()
  };
  db.notes.push(newNote);
  res.status(201).json({ success: true, message: 'Note saved!', data: newNote });
});

router.put('/:id', authenticateToken, (req, res) => {
  const idx = db.notes.findIndex(n => n.id === req.params.id && n.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Note not found.' });
  db.notes[idx] = { ...db.notes[idx], ...req.body, id: req.params.id, userId: req.user.id, updatedAt: new Date().toISOString() };
  res.json({ success: true, message: 'Note updated!', data: db.notes[idx] });
});

router.delete('/:id', authenticateToken, (req, res) => {
  const idx = db.notes.findIndex(n => n.id === req.params.id && n.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Note not found.' });
  db.notes.splice(idx, 1);
  res.json({ success: true, message: 'Note deleted.' });
});

module.exports = router;
