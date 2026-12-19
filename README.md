# Where-is-Waldo
A full-stack Where's Waldo? photo-tagging game built with React, Vite, Express, Prisma, and PostgreSQL. Players can pan and zoom across detailed scenes, find hidden characters, track their completion time, and compete on the leaderboard.

## Live Demo
- Frontend: https://wheres-waldo-57q4.onrender.com/
- Backend: https://where-is-waldo-backend-yom2.onrender.com

## Features
- Interactive pan-and-zoom game canvas powered by react-zoom-pan-pinch
- Multiple playable scenes (Beach, Skiing, Space Station, and more)
- Character targeting and server-side validation
- Player timing and leaderboard persistence with PostgreSQL and Prisma
- Responsive UI with client-side routing via react-router

Responsive UI with client-side routing via react-router

## Tech Stack
### Frontend
- React 19 & Vite
- React Router
- react-zoom-pan-pinch

### Backend
- Node.js & Express 5
- Prisma ORM 7 (@prisma/client & @prisma/adapter-pg)
- PostgreSQL (pg)
- CORS, dotenv, node-cron

### Deployment
- Render (Static Site for frontend, Web Service for backend, PostgreSQL Free tier)
