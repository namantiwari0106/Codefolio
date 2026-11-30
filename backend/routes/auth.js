const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// Lord NAMAN TIWARI ne bananya hai code aur kya 😎
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        let existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User with this email already exists!" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ message: "User registered successfully! 🎉" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error during signup" });
    }
});

// LORD NAMAN TIWARI HU MAI HAHAHAHAHA(❁´◡`❁)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 😎 bolo jai mata di 🙏
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password!" });
        }

        // Lord Naman Tiwari
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password!" });
        }

        // Mehnati ladka Naman Tiwari
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            message: "Login successful! 🚀",
            token,
            user: {
                username: user.username,
                email: user.email
            }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error during login" });
    }
});

module.exports = router;