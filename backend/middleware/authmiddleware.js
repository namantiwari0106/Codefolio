const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // 1. Header se token nikaalo
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "No token provided, authorization denied!" });
    }

    const token = authHeader.split(' ')[1];

    try {
        // 2. Token verify karo (JWT_SECRET se)
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId; // User ID ko request mein attach kar do
        next(); // Agle route par bhej do
    } catch (err) {
        res.status(401).json({ message: "Token is not valid!" });
    }
};

module.exports = authMiddleware;