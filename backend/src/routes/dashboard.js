const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../data/db');

// GET dashboard summary
router.get('/summary', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const today = new Date().toISOString().split('T')[0];

  const reminders = db.reminders.filter(r => r.userId === userId);
  const calls = db.calls.filter(c => c.userId === userId);
  const tasks = db.tasks.filter(t => t.userId === userId);
  const notes = db.notes.filter(n => n.userId === userId);
  const events = db.calendarEvents.filter(e => e.userId === userId);
  const todayEvents = events.filter(e => e.date === today || e.recurring);

  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const activeReminders = reminders.filter(r => r.active).length;
  const todayCalls = calls.filter(c => c.scheduledDate === today).length;

  const user = db.users.find(u => u.id === userId);

  res.json({
    success: true,
    data: {
      user: { name: user?.name, plan: user?.plan, language: user?.primaryLanguage },
      stats: {
        totalReminders: reminders.length,
        activeReminders,
        totalTasks: tasks.length,
        completedTasks,
        pendingTasks,
        completionRate: tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0,
        totalNotes: notes.length,
        scheduledCalls: calls.length,
        todayCalls,
        todayEvents: todayEvents.length,
        totalEvents: events.length
      },
      todaySchedule: todayEvents.sort((a, b) => a.startTime.localeCompare(b.startTime)),
      upcomingCalls: calls.filter(c => c.status === 'scheduled').slice(0, 3),
      recentNotes: notes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3),
      highPriorityTasks: tasks.filter(t => t.priority === 'high' && t.status === 'pending').slice(0, 5)
    }
  });
});

// GET morning briefing
router.get('/briefing', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const today = new Date().toISOString().split('T')[0];
  const user = db.users.find(u => u.id === userId);

  const todayEvents = db.calendarEvents.filter(e =>
    e.userId === userId && (e.date === today || e.recurring)
  ).sort((a, b) => a.startTime.localeCompare(b.startTime));

  const pendingTasks = db.tasks.filter(t => t.userId === userId && t.status === 'pending');
  const activeReminders = db.reminders.filter(r => r.userId === userId && r.active);

  res.json({
    success: true,
    data: {
      greeting: `Good morning, ${user?.name}! Here is your daily briefing.`,
      date: new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      language: user?.primaryLanguage,
      events: todayEvents,
      pendingTasks: pendingTasks.length,
      topTasks: pendingTasks.slice(0, 3),
      reminders: activeReminders.slice(0, 5),
      weather: { temp: '28°C', condition: 'Partly Cloudy', city: 'Hyderabad' },
      quote: 'Every morning is a fresh beginning. Every day is the world made new.'
    }
  });
});

module.exports = router;
