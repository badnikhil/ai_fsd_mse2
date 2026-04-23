const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

// @desc    Register student
// @route   POST /api/register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if student exists
        const studentExists = await Student.findOne({ email });
        if (studentExists) {
            return res.status(400).json({ success: false, message: 'Duplicate email' });
        }

        const student = await Student.create({
            name,
            email,
            password
        });

        const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
            expiresIn: '30d'
        });

        res.status(201).json({ success: true, token });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @desc    Login student
// @route   POST /api/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }

        const student = await Student.findOne({ email }).select('+password');

        if (!student || !(await student.matchPassword(password))) {
            return res.status(401).json({ success: false, message: 'Invalid login' });
        }

        const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
            expiresIn: '30d'
        });

        res.status(200).json({ success: true, token });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
