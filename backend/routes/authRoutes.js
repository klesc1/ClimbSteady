const express = require('express');
const bcrypt = require('bcryptjs');
const sql = require('../db');
const router = express.Router();

// REGISTER
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    // validation checks
    if (!username || !email || !password)
        return res.status(400).json({
            success:false,
            error:'All fields are required'
        });

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email))
        return res.status(400).json({
            success:false,
            error:'Invalid email format'
        });

    if (password.length < 6)
        return res.status(400).json({
            success:false,
            error:'Password must be at least 6 characters'
        });

    try {
        const checkReq = new sql.Request();
        checkReq.input('email', sql.NVarChar, email);
        const exists = await checkReq.query(`SELECT id FROM Users WHERE email=@email`);
        if (exists.recordset.length) {
          return res.status(400).json({ success:false, error:'Email already registered' }); // check if email exists before inserting into db
        }

        // hash password before saving
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // insert user into db
        const request = new sql.Request();
        request.input('username', sql.NVarChar, username);
        request.input('email', sql.NVarChar, email);
        request.input('password_hash', sql.NVarChar, passwordHash);
        await request.query(`
            INSERT INTO Users (username, email, password_hash)
            VALUES (@username, @email, @password_hash)
        `);

        res.json({
            success:true,
            message:'User registered successfully'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success:false,
            error:'Error registering user'
        });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({
            success:false,
            error:'All fields are required'
        });

    try {
        const request = new sql.Request();
        request.input('email', sql.NVarChar, email);

        const result = await request.query(`
            SELECT * FROM Users WHERE email=@email
        `);

        if (result.recordset.length === 0)
            return res.status(400).json({
                success:false,
                error:'No user found with this email'
            });
        
        const user = result.recordset[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch)
            return res.status(400).json({
                success:false,
                error:'Incorrect password'
            });

        req.session.userId = user.id; // save user id in session


        res.json({
            success: true,
            message: `Logged in successfully, Welcome ${user.username}`, // json for frontend
            username: user.username,
            userId: user.id,
        });
    } catch (err) {
        console.error('LOGIN ERROR:', err);
        res.status(500).json({
            success:false,
            error:'Error logging in'
        });
    }
});

// LOGOUT
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('LOGOUT ERROR:', err);
            return res.status(500).json({
                success:false,
                error:'Error logging out'});
        }
        res.json({
            success:true,
            message:'Logged out successfully'
        });
    });
});

module.exports = router;