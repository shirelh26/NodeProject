const jwt = require('jsonwebtoken');

const adminAuth = (req, res, next) => {
    const token = req.session.token;
    
    if (!token && (!req.session.user || req.session.user.role !== 'admin')) {
        return res.status(401).send("נא להתחבר כמנהל");
    }

    try {
        if (token) {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (decoded.role === 'admin') return next();
        }
        
        if (req.session.user && req.session.user.role === 'admin') {
            return next();
        }
        
        res.status(403).send("אין לך הרשאת מנהל");
    } catch (err) {
        res.status(401).send("חיבור לא תקין או פג תוקף");
    }
};

module.exports = adminAuth;