# Sarvarbek Hasanov — Full-Stack Portfolio (Node.js + SQLite)

## Stack
- **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript (`public/index.html`)
- **Backend:** Node.js + Express (`server.js`)
- **Database:** SQLite (`portfolio.db`, initialized from `schema.sql` via `db.js`)

## Quick Start
```bash
npm install
npm start
```
Then open `http://localhost:3000`.

## API Endpoints
- `GET /api/projects` — List seeded projects (optional `?category=web|ai|3d|edtech`)
- `GET /api/profile/photo` & `POST /api/profile/photo` — Load or save your upfront portrait photo in SQLite
- `GET /api/inquiries` & `POST /api/inquiries` — Store and view contact form inquiries in SQLite
