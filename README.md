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

3. Set up .env file with session_secret.

4. Run the server:

node backend/server.js

(The server runs at http://localhost:3000)

## API Routes:

- POST /auth/register (Register a new user)
- POST /auth/login (Login)
- GET /auth/logout (Logout)
- POST /sessions (Add a climbing session)
- GET /sessions (View all sessions)
- PUT /sessions/:id (Update a session)
- DELETE /sessions/:id (Delete a session)
- GET /dashboard (View user dashboard info)

(All routes return JSON data.)

## Future Additions/Improvements:

- Full frontend dashboard.
- Integration with external climbing APIs.

---

Thanks for checking this out!

- Karina L
