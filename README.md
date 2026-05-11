# Voice Agent Pro 🎙️

> Your Intelligent Multilingual AI Voice Assistant

**Speaks English • Telugu • Tamil • Hindi • Malayalam**

A complete Full-Stack SaaS application built with Next.js 14 + Express.js REST API.

---

## 🏗️ Project Structure

```
voice-ag/
├── frontend/          # Next.js 14 Frontend (SaaS App)
│   ├── src/app/
│   │   ├── page.js               # Landing Page
│   │   ├── login/page.js         # Login
│   │   ├── register/page.js      # Registration
│   │   └── dashboard/
│   │       ├── page.js           # Dashboard Home
│   │       ├── reminders/page.js # Reminders CRUD
│   │       ├── calls/page.js     # Call Scheduler
│   │       ├── tasks/page.js     # Task Manager
│   │       ├── notes/page.js     # Voice Notes
│   │       ├── calendar/page.js  # Calendar
│   │       └── settings/page.js  # Settings
│   └── src/lib/api.js            # Axios API Client
├── backend/           # Express.js REST API
│   └── src/
│       ├── server.js             # Main server
│       ├── routes/               # All API routes
│       ├── controllers/          # Auth controller
│       ├── middleware/           # JWT auth middleware
│       └── data/db.js            # In-memory database
└── voice_agent_pro.json          # Product data JSON
```

---

## 🚀 Quick Start

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
# API running at http://localhost:5000
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
# App running at http://localhost:3000
```

---

## 🔑 Demo Account

| Field    | Value                  |
|----------|------------------------|
| Email    | priya@example.com      |
| Password | password               |

Or click **"Try Demo Account"** on the login page!

---

## 📡 API Endpoints

| Method | Endpoint                  | Description           |
|--------|---------------------------|-----------------------|
| POST   | `/api/auth/register`      | Register new user     |
| POST   | `/api/auth/login`         | Login user            |
| GET    | `/api/auth/me`            | Get current user      |
| GET    | `/api/reminders`          | List reminders        |
| POST   | `/api/reminders`          | Create reminder       |
| PATCH  | `/api/reminders/:id/toggle` | Toggle active       |
| GET    | `/api/calls`              | List calls            |
| POST   | `/api/calls`              | Schedule call         |
| GET    | `/api/tasks`              | List tasks            |
| POST   | `/api/tasks`              | Create task           |
| PATCH  | `/api/tasks/:id/complete` | Toggle complete       |
| GET    | `/api/notes`              | List notes            |
| POST   | `/api/notes`              | Create note           |
| GET    | `/api/calendar`           | List events           |
| GET    | `/api/dashboard/summary`  | Dashboard stats       |
| GET    | `/api/dashboard/briefing` | Morning briefing      |
| GET    | `/api/settings/plans`     | Subscription plans    |
| GET    | `/api/product`            | Product JSON data     |
| GET    | `/health`                 | Health check          |

---

## 🌐 Features

- ✅ **5 Languages** — EN, TE, TA, HI, ML
- ✅ **JWT Authentication** — Secure login/register
- ✅ **Smart Reminders** — CRUD with type/priority
- ✅ **Call Scheduler** — Plan & manage calls
- ✅ **Task Manager** — With progress tracking
- ✅ **Voice Notes** — Search & categorize
- ✅ **Calendar** — Events with recurring support
- ✅ **Dashboard** — Real-time stats & briefing
- ✅ **Settings** — Language, voice, subscription
- ✅ **Glassmorphism UI** — Dark mode, animated
- ✅ **Responsive Design** — Mobile friendly

---

## 🛡️ Tech Stack

| Layer      | Technology         |
|------------|--------------------|
| Frontend   | Next.js 14, React 18 |
| Styling    | Vanilla CSS (Design System) |
| Backend    | Node.js, Express.js |
| Auth       | JWT (jsonwebtoken) |
| Security   | Helmet, CORS, Rate Limiting |
| Database   | In-memory (upgrade to PostgreSQL/MongoDB) |

---

## 📧 Support

support@voiceagentpro.in | www.voiceagentpro.in

**Voice Agent Pro** — Your life. Your language. Your voice.
