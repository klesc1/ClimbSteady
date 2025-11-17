// load environment variables from .env file
// .env keeps info safe
const path = require('path');
// load environment variables from .env file located in the backend folder
require('dotenv').config({ path: path.join(__dirname, '.env') });

// import packages
const express = require('express');
const session = require('express-session');
// keep path defined above

// db connection
require('./db');

// import routes
const authRoutes = require('./routes/authRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes'); // for html

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend', 'public'))); // serve frontend files

// session setup (single middleware), cookie options set for dev so the browser stores session cookie.
app.use(session({
    secret: process.env.SESSION_SECRET || 'dev-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 24 * 60 * 60 * 1000, secure: false, sameSite: 'lax' }
}));

// use routes
app.use('/auth', authRoutes);
app.use('/sessions', sessionRoutes);
app.use('/dashboard', dashboardRoutes); // for html

//api info route
app.get('/info', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to the Climbing Tracker API',
        endpoints: {
            auth: {
                register: 'POST /auth/register',
                login: 'POST /auth/login',
                logout: 'GET /auth/logout'
            },
            sessions: {
                add: 'POST /sessions',
                viewAll: 'GET /sessions',
                edit: 'PUT /sessions/:id',
                delete: 'DELETE /sessions/:id'
            },
            dashboard: {
                view: 'GET /dashboard'
            }
        },
        note: 'All protected routes require authentication via session cookies.'
    });
});

//start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));