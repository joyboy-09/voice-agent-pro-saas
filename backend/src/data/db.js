// In-memory database (replace with real DB like PostgreSQL/MongoDB in production)
const { v4: uuidv4 } = require('uuid');

const db = {
  users: [
    {
      id: 'user-001',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // "password"
      primaryLanguage: 'EN',
      secondaryLanguage: 'HI',
      wakeWord: 'Hey Agent',
      voiceSpeed: 1.0,
      voicePitch: 'Medium',
      briefingTime: '06:00',
      theme: 'dark',
      createdAt: new Date('2024-01-15').toISOString(),
      plan: 'pro'
    },
    {
      id: 'user-002',
      name: 'Arjun Reddy',
      email: 'arjun@example.com',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
      primaryLanguage: 'TE',
      secondaryLanguage: 'EN',
      wakeWord: 'అరె ఏజంట్',
      voiceSpeed: 1.0,
      voicePitch: 'Medium',
      briefingTime: '07:00',
      theme: 'dark',
      createdAt: new Date('2024-02-10').toISOString(),
      plan: 'basic'
    }
  ],
  reminders: [
    {
      id: 'rem-001', userId: 'user-001', title: 'Blood Pressure Medicine',
      description: 'Take morning tablet with water', time: '08:00',
      frequency: 'daily', type: 'medication', priority: 'high',
      language: 'EN', active: true, createdAt: new Date().toISOString()
    },
    {
      id: 'rem-002', userId: 'user-001', title: 'Team Standup',
      description: 'Daily team meeting', time: '09:00',
      frequency: 'weekdays', type: 'meeting', priority: 'high',
      language: 'EN', active: true, createdAt: new Date().toISOString()
    },
    {
      id: 'rem-003', userId: 'user-001', title: 'Evening Walk',
      description: 'Go for a 30-minute walk', time: '18:30',
      frequency: 'daily', type: 'health', priority: 'medium',
      language: 'EN', active: true, createdAt: new Date().toISOString()
    }
  ],
  calls: [
    {
      id: 'call-001', userId: 'user-001', contactName: 'Mom',
      contactNumber: '+91-9876543210', scheduledTime: '19:00',
      scheduledDate: new Date().toISOString().split('T')[0],
      frequency: 'weekly', day: 'Sunday', status: 'scheduled',
      notes: 'Weekly family call', language: 'EN',
      createdAt: new Date().toISOString()
    },
    {
      id: 'call-002', userId: 'user-001', contactName: 'Dr. Ravi',
      contactNumber: '+91-9988776655', scheduledTime: '11:00',
      scheduledDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      frequency: 'once', status: 'scheduled',
      notes: 'Follow-up consultation', language: 'EN',
      createdAt: new Date().toISOString()
    }
  ],
  tasks: [
    {
      id: 'task-001', userId: 'user-001', title: 'Review Q1 Report',
      description: 'Go through the quarterly financial report',
      priority: 'high', status: 'pending',
      dueDate: new Date(Date.now() + 3600000 * 5).toISOString(),
      category: 'work', language: 'EN', createdAt: new Date().toISOString()
    },
    {
      id: 'task-002', userId: 'user-001', title: 'Buy Groceries',
      description: 'Milk, eggs, bread, vegetables, fruits',
      priority: 'medium', status: 'pending',
      dueDate: new Date(Date.now() + 3600000 * 3).toISOString(),
      category: 'personal', language: 'EN', createdAt: new Date().toISOString()
    },
    {
      id: 'task-003', userId: 'user-001', title: 'Exercise',
      description: '30-minute morning workout',
      priority: 'medium', status: 'completed',
      dueDate: new Date().toISOString(),
      category: 'health', language: 'EN', createdAt: new Date().toISOString()
    },
    {
      id: 'task-004', userId: 'user-001', title: 'Read Product Docs',
      description: 'Review Voice Agent Pro documentation',
      priority: 'low', status: 'pending',
      dueDate: new Date(Date.now() + 3600000 * 8).toISOString(),
      category: 'learning', language: 'EN', createdAt: new Date().toISOString()
    }
  ],
  notes: [
    {
      id: 'note-001', userId: 'user-001', title: 'Meeting Notes - Q1 Review',
      content: 'Revenue up 23%. Need to focus on South India market expansion. Telugu and Tamil regions showing strong growth.',
      category: 'work', tags: ['meeting', 'q1', 'revenue'],
      language: 'EN', createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 'note-002', userId: 'user-001', title: 'Shopping List',
      content: 'Milk, eggs, bread, vegetables, fruits, toothpaste, shampoo',
      category: 'personal', tags: ['shopping', 'groceries'],
      language: 'EN', createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: 'note-003', userId: 'user-001', title: 'Doctor Advice',
      content: 'Take blood pressure medicine before breakfast. Walk 30 minutes daily. Reduce salt intake.',
      category: 'health', tags: ['health', 'doctor', 'medicine'],
      language: 'EN', createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ],
  calendarEvents: [
    {
      id: 'evt-001', userId: 'user-001', title: 'Team Standup',
      description: 'Daily team sync', startTime: '09:00', endTime: '09:30',
      date: new Date().toISOString().split('T')[0], type: 'meeting',
      recurring: true, recurrence: 'weekdays', language: 'EN',
      createdAt: new Date().toISOString()
    },
    {
      id: 'evt-002', userId: 'user-001', title: "Doctor's Appointment",
      description: 'Annual health checkup', startTime: '11:00', endTime: '12:00',
      date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      type: 'appointment', recurring: false, language: 'EN',
      createdAt: new Date().toISOString()
    },
    {
      id: 'evt-003', userId: 'user-001', title: 'Product Launch Meeting',
      description: 'Voice Agent Pro v2 launch planning',
      startTime: '14:00', endTime: '15:30',
      date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      type: 'meeting', recurring: false, language: 'EN',
      createdAt: new Date().toISOString()
    }
  ],
  subscriptions: [
    {
      id: 'sub-001',
      name: 'Basic',
      price: 0,
      currency: 'INR',
      billingCycle: 'monthly',
      features: ['3 languages', '5 reminders/day', '10 tasks', 'Basic voice commands', 'Email support'],
      maxLanguages: 3,
      maxReminders: 5,
      maxTasks: 10
    },
    {
      id: 'sub-002',
      name: 'Pro',
      price: 299,
      currency: 'INR',
      billingCycle: 'monthly',
      features: ['All 5 languages', 'Unlimited reminders', 'Unlimited tasks', 'File access', 'Calendar sync', 'Priority support', 'Advanced AI features'],
      maxLanguages: 5,
      maxReminders: -1,
      maxTasks: -1,
      popular: true
    },
    {
      id: 'sub-003',
      name: 'Business',
      price: 799,
      currency: 'INR',
      billingCycle: 'monthly',
      features: ['Everything in Pro', 'Team collaboration', 'API access', 'Custom wake word', 'Analytics dashboard', 'Dedicated support', 'White-label option'],
      maxLanguages: 5,
      maxReminders: -1,
      maxTasks: -1
    }
  ]
};

module.exports = db;
module.exports.uuidv4 = uuidv4;
