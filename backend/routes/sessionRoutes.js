const express = require('express');
const sql = require('../db');
const isAuthenticated = require('../middleware/authMiddleware');
const router = express.Router();

// ADD session
router.post('/', isAuthenticated, async (req, res) => {const { session_date, location, route_grade, duration_minutes, notes } = req.body;

    // make sure user is logged in
    if (!session_date || !location || !route_grade || !duration_minutes)
        return res.status(400).json({
            success:false,
            error:'Missing required fields'
        });

    try {
        const request = new sql.Request();
        request.input('user_id', sql.Int, req.session.userId);
        request.input('session_date', sql.Date, session_date);
        request.input('location', sql.NVarChar, location);
        request.input('route_grade', sql.NVarChar, route_grade);
        request.input('duration_minutes', sql.Int, duration_minutes);
        request.input('notes', sql.NVarChar, notes);

        //insert session into database
        await request.query(`
            INSERT INTO ClimbingSessions (user_id, session_date, location, route_grade, duration_minutes, notes)
            VALUES (@user_id, @session_date, @location, @route_grade, @duration_minutes, @notes)
        `);

        res.json({
            success:true,
            message:'Climbing session added successfully!',
            session: {session_date, location, route_grade, duration_minutes}
        });
    } catch (err) {
        console.error('ADD SESSION ERROR:', err);
        res.status(500).json({
            success:false,
            error:'Error adding session'
        });
    }
});

// VIEW all sessions for logged in user
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const request = new sql.Request();
        request.input('user_id', sql.Int, req.session.userId);

        const result = await request.query(`
            SELECT session_date, location, route_grade, duration_minutes, notes
            FROM ClimbingSessions
            WHERE user_id=@user_id
            ORDER BY session_date DESC
        `);
        // send sessions as json
        res.json({
            success:true,
            sessions:result.recordset
        });
    } catch (err) {
        console.error('GET SESSIONS ERROR:', err);
        res.status(500).json({
            success:false,
            error:'Error fetching sessions'
        });
    }
});

// EDIT session
router.put('/:id', isAuthenticated, async (req, res) => {
    const sessionId = req.params.id;
    const { session_date, location, route_grade, duration_minutes,notes } = req.body;

    if (!session_date || !location || !route_grade || !duration_minutes)
        return res.status(400).json({
            success:false,
            error:'Missing required fields'
        });

    try {
        const request = new sql.Request();
        request.input('session_id', sql.Int, sessionId);
        request.input('user_id', sql.Int, req.session.userId);
        request.input('session_date', sql.Date, session_date);
        request.input('location', sql.NVarChar, location);
        request.input('route_grade', sql.NVarChar, route_grade);
        request.input('duration_minutes', sql.Int, duration_minutes);
        request.input('notes', sql.NVarChar, notes);

        await request.query(`
            UPDATE ClimbingSessions
            SET session_date=@session_date, location=@location, route_grade=@route_grade,
                duration_minutes=@duration_minutes, notes=@notes
            WHERE id=@session_id AND user_id=@user_id
        `);

        res.json({
            success:true,
            message:'Session updated successfully!'
        });
    } catch (err) {
        console.error('EDIT SESSION ERROR:', err);
        res.status(500).json({
            success:false,
            error:'Error updating session'
        });
    }
});

// DELETE session
router.delete('/:id', isAuthenticated, async (req, res) => {
    const sessionId = req.params.id;

    try {
        const request = new sql.Request();
        request.input('session_id', sql.Int, sessionId);
        request.input('user_id', sql.Int, req.session.userId);

        await request.query(`
            DELETE FROM ClimbingSessions
            WHERE id=@session_id AND user_id=@user_id
        `);

        res.json({
            success:true,
            message:'Session deleted successfully!'
        });
    } catch (err) {
        console.error('DELETE SESSION ERROR:', err);
        res.status(500).json({
            success:false,
            error:'Error deleting session'
        });
    }
});


module.exports = router;