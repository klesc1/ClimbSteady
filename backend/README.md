# Backend (notes)

This folder contains the Express server and the DB connection for the ClimbSteady app.

## Environment

- Place your `.env` file in `backend/.env`.

---

SESSION_SECRET=secret-psw
PORT=3000

---

## Database setup (SQL Server)

1. Start your SQL Server instance.
2. Create a database called `CLIMBDB`.
3. Run `backend/schema.sql` in SSMS or `sqlcmd` to create the `Users` and `ClimbingSessions` tables.

## Run server

From the project root:

npm start

This runs `node backend/server.js` and serves the static frontend from `frontend/public/`.
