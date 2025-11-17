const express = require('express');
const path = require('path');
const isAuthenticated = require('../middleware/authMiddleware');
const sql = require('../db'); 
const router = express.Router();

// welcome route
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const request = new sql.Request();
        request.input('user_id', sql.Int, req.session.userId);

        // Fetch user's name from database
        const result = await request.query(`
            SELECT username 
            FROM Users 
            WHERE id = @user_id
        `);

        if (result.recordset.length === 0) {
            return res.status(404).json({
                success:false,
                error: 'User not found'
            });
        }

        const user = result.recordset[0];

        res.json({
            success: true,
            message: `Welcome to your dashboard, ${user.username}!`,
            userId: req.session.userId,
            username: user.username
        });
    } catch (err) {
        console.error('DASHBOARD ERROR:', err);
        res.status(500).json({
            success:false,
            error: 'Error loading dashboard'
        });
    }
});

module.exports = router;