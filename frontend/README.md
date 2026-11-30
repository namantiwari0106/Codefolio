# CodeFolio — Developer Portfolio Builder

A full-stack portfolio builder web application created for the Persevex Full-Stack Web Development internship[cite: 10].

## Tech Stack
- **Frontend:** React.js (Vite), Axios, CSS
- **Backend:** Node.js, Express.js, JWT, bcrypt
- **Database:** MongoDB

## How to Run Locally
1. Start the backend server:
   cd backend
   node server.js
2. Start the frontend development server:
   cd frontend
   npm run dev

## System Design Note
- **Authentication & Protected Routes:** Users authenticate via JWT tokens stored in `localStorage` and sent in the `Authorization` header to update portfolio data in MongoDB[cite: 1, 18, 20].
- **Dashboard & Portfolio Structure:** Separate dashboard editing flow with structured profile, bio, and skills data designed to support dynamic portfolio templates and public profile views[cite: 10, 11, 12].
