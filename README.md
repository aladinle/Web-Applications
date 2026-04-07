# Clean Eating (Web App)

Clean Eating is a full-stack meal tracking and recipe management application with authentication, REST APIs, MongoDB persistence, analytics, and a responsive dashboard.

## Features

- Public recipe browsing without authentication
- User registration and login with JWT-based authentication
- Recipe CRUD with ownership enforcement
- Meal tracking CRUD for breakfast, lunch, dinner, and snacks
- Interactive dashboards for calories, macros, hydration, and consistency
- Health insights generated from meal logging patterns

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt

## Environment Variables

Create `server/.env` from `server/.env.example`:

```bash
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/clean-eating
JWT_SECRET=replace-with-a-secure-secret
CLIENT_URL=http://localhost:5173
```

## Install and Run

```bash
npm install
npm run dev
```
