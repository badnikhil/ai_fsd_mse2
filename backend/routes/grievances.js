const express = require('express');
const router = express.Router();
const Grievance = require('../models/Grievance');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// @desc    Submit grievance
// @route   POST /api/grievances
router.post('/', async (req, res) => {
    try {
        req.body.student = req.student.id;
        const grievance = await Grievance.create(req.body);
        res.status(201).json({ success: true, data: grievance });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @desc    View all grievances for the logged-in student
// @route   GET /api/grievances
router.get('/', async (req, res) => {
    try {
        const grievances = await Grievance.find({ student: req.student.id });
        res.status(200).json({ success: true, count: grievances.length, data: grievances });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @desc    Search grievances
// @route   GET /api/grievances/search
router.get('/search', async (req, res) => {
    try {
        const { title } = req.query;
        const grievances = await Grievance.find({
            student: req.student.id,
            title: { $regex: title, $options: 'i' }
        });
        res.status(200).json({ success: true, data: grievances });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @desc    View grievance by ID
// @route   GET /api/grievances/:id
router.get('/:id', async (req, res) => {
    try {
        const grievance = await Grievance.findOne({
            _id: req.params.id,
            student: req.student.id
        });

        if (!grievance) {
            return res.status(404).json({ success: false, message: 'Grievance not found' });
        }

        res.status(200).json({ success: true, data: grievance });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @desc    Update grievance
// @route   PUT /api/grievances/:id
router.put('/:id', async (req, res) => {
    try {
        let grievance = await Grievance.findOne({
            _id: req.params.id,
            student: req.student.id
        });

        if (!grievance) {
            return res.status(404).json({ success: false, message: 'Grievance not found' });
        }

        grievance = await Grievance.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: grievance });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @desc    Delete grievance
// @route   DELETE /api/grievances/:id
router.delete('/:id', async (req, res) => {
    try {
        const grievance = await Grievance.findOne({
            _id: req.params.id,
            student: req.student.id
        });

        if (!grievance) {
            return res.status(404).json({ success: false, message: 'Grievance not found' });
        }

        await Grievance.deleteOne({ _id: req.params.id });

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
