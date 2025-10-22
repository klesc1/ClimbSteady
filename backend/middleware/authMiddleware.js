function isAuthenticated(req, res, next) {
    if (!req.session.userId) {  //if no userid in session, user isn't logged out
        return res.status(401).json({
            success:false,
            error: 'Not authorized, please log in.'
        });
    }
    next(); //if logged in move to next route handler
}

module.exports = isAuthenticated; //function reusable in other files