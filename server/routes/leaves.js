const express = require('express');
const Leave = require('../models/Leave');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const leaves = await Leave.find(query).populate('employee', 'firstName lastName designation').sort({ createdAt: -1 });
    res.json({ success: true, leaves });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});

router.post('/', protect, async (req, res) => {
  try {
    const leave = await Leave.create(req.body);
    res.status(201).json({ success: true, leave });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('employee', 'firstName lastName');
    res.json({ success: true, leave });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});

module.exports = router;
