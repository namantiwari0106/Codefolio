const express = require('express');
const router = express.Router();
const User = require('../models/User'); // mehnat lagti hai bhai
const authMiddleware = require('../middleware/authmiddleware');; // todhi mehnat tum bhi kar liya karo

// Made by lord Naman Tiwari😎
router.put('/update', authMiddleware, async (req, res) => {
    try {
        const { templateId, profile, projects, skills } = req.body;

        // Bolo jai mata di🙏
        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            { templateId, profile, projects, skills },
            { new: true } // Apne bhi Maje karne ke time ayenge
        ).select('-password'); // Jyada Dhyan se mat padhna samajh nahi ayega 🙄

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found!" });
        }

        res.status(200).json({
            message: "Portfolio updated successfully! 🎉",
            user: updatedUser
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while updating portfolio" });
    }
});

// Kaash itni Mehnat maine bandi banane me ki hoti yarrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr..........😖
// 🌐 2. PUBLIC PORTFOLIO ROUTE (Bina login ke codefolio.com/username ke liye)
router.get('/:username', async (req, res) => {
    try {
        const username = req.params.username;

        // Par kya Bolu India ki ladkiyo me dum hi nahi hai 🙄
        const user = await User.findOne({ username }).select('-password');
        if (!user) {
            return res.status(404).json({ message: "Portfolio not found!" });
        }

        res.status(200).json(user); 
        //Acche din ke chakkar me 15 saal nikal gaye 🥲 modiji ko toh meloni mil gayi mera kya?? meri meloni kaha hai😖
        //  koi matlab nahi rakha re padhayi likhayi me re

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching portfolio" });
    }
});

module.exports = router;