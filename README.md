# ClimbSteady

This is a simple web-based climbing session tracker built with Node.js, Express, Microsoft SQL Server.
It uses user authentication, session management and CRUD operations for climbing sessions.

## Features:

- User registration and login with hashed passwords.
- Session-based authentication.
- Add, view, edit and delete climbing sessions.
- Returns data in JSON format. API focused.

## Tech:

- Backend: Node.js, Express
- Database: Microsoft SQL Server
- Authentication: bcryptjs, express-session
- Testing: Postman

## Installation:

1. Clone the repo:

git clone https://github.com/klesc1/ClimbSteady.git

2. Install dependencies:

cd backend
npm install

3. Create the database

- Open SQL Server Management Studio and create a database named `CLIMBDB`.
- Run `backend/schema.sql` against that database to create the tables.

3. Configure environment variables

- Create a file `backend/.env` with session_secret.

4. Start the server

npm start

The server will serve the static frontend from `frontend/public/` on the port in `backend/.env` (default 3000).

## API overview

- POST `/auth/register` - register
- POST `/auth/login` - login
- GET `/auth/logout` - logout
- POST `/sessions` - add a session (authenticated)
- GET `/sessions` - list sessions (authenticated)
- PUT `/sessions/:id` - edit a session (authenticated)
- DELETE `/sessions/:id` - delete a session (authenticated)
- GET `/dashboard` - dashboard JSON (authenticated)

All API responses are JSON. The app uses `express-session` for auth, with a session cookie. When calling the API from the browser, `fetch` requests must include credentials (for example `credentials: 'same-origin'`) so cookies are sent.

---

Thanks for checking this out!

- Karina L
