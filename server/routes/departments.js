const express = require('express');
const Department = require('../models/Department');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/', protect, async (req, res) => {
  try {
    const departments = await Department.find().populate('head', 'firstName lastName');
    res.json({ success: true, departments });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});
router.post('/', protect, async (req, res) => {
  try {
    const dept = await Department.create(req.body);
    res.status(201).json({ success: true, department: dept });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});
router.put('/:id', protect, async (req, res) => {
  try {
    const dept = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, department: dept });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});
module.exports = router;
