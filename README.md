# Ledger — Course Tracker

A full-stack app for tracking progress through online courses: add a course, log lessons completed, and see status (not started / in progress / completed) at a glance.

Built with:
- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB (via Mongoose)
- **API style:** RESTful JSON API

This project directly extends the ideas from the E-Learning Platform project on the resume, but rebuilt with the JavaScript/React/Node stack instead of PHP.

---

## Project structure

```
course-tracker/
├── backend/
│   ├── controllers/courseController.js   # request handlers / business logic
│   ├── models/Course.js                  # Mongoose schema + virtuals (status, progress %)
│   ├── routes/courseRoutes.js            # REST route definitions
│   ├── server.js                         # Express app entry point
│   ├── .env.example                      # copy to .env and fill in
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── CourseCard.jsx
    │   │   ├── CourseForm.jsx
    │   │   └── ProgressRing.jsx
    │   ├── api.js                        # fetch wrapper for the backend API
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    └── package.json
```

---

## Prerequisites

- Node.js 18+ and npm
- MongoDB — either:
  - **Local:** install MongoDB Community Server and run `mongod`, or
  - **Free cloud option:** create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and copy the connection string

---

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set `MONGO_URI` to your local or Atlas connection string.

```bash
npm run dev
```

The API will run at `http://localhost:5000`. Check it's alive:

```bash
curl http://localhost:5000/api/health
```

### API reference

| Method | Endpoint                     | Description                          |
|--------|-------------------------------|---------------------------------------|
| GET    | `/api/courses`                 | List all courses (optional `?status=`) |
| GET    | `/api/courses/:id`              | Get one course                        |
| POST   | `/api/courses`                  | Create a course                       |
| PUT    | `/api/courses/:id`               | Full update                           |
| PATCH  | `/api/courses/:id/progress`      | Adjust lessons completed (`{ "delta": 1 }`) |
| DELETE | `/api/courses/:id`               | Delete a course                       |

Example request:

```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"React & Node Fundamentals","instructor":"Self-paced","category":"Web Dev","totalLessons":12}'
```

---

## 2. Frontend setup

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`). The dev server proxies `/api` requests to the backend on port 5000 (see `vite.config.js`), so both must be running.

---

## What this project demonstrates

- Designing a REST API (routes, controllers, models) from scratch
- Using Mongoose schemas, validation, and virtuals to keep derived data (status, progress %) in sync automatically
- Building a React UI that talks to a real backend: fetch calls, loading/error states, optimistic-feeling updates
- Component decomposition (`CourseCard`, `CourseForm`, `ProgressRing`)
- Basic UX details: filtering, empty states, disabled states on boundary conditions (can't go below 0 or above total lessons)

## Ideas to extend it further

- Add authentication so each user has their own course list
- Add due dates / reminders
- Deploy backend (Render/Railway) + frontend (Vercel/Netlify) and link the live demo on your resume
