const express = require('express');
const Payroll = require('../models/Payroll');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const { month, year, status } = req.query;
    const query = {};
    if (month) query.month = month;
    if (year) query.year = year;
    if (status) query.status = status;
    const payroll = await Payroll.find(query).populate('employee', 'firstName lastName designation department').sort({ createdAt: -1 });
    res.json({ success: true, payroll });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});

router.post('/generate', protect, async (req, res) => {
  try {
    const { employeeId, month, year, basicSalary, hra, allowances, deductions, tax } = req.body;
    const netSalary = basicSalary + (hra || 0) + (allowances || 0) - (deductions || 0) - (tax || 0);
    const payroll = await Payroll.create({ employee: employeeId, month, year, basicSalary, hra, allowances, deductions, tax, netSalary });
    res.status(201).json({ success: true, payroll });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});

router.put('/:id/pay', protect, async (req, res) => {
  try {
    const payroll = await Payroll.findByIdAndUpdate(req.params.id, { status: 'paid', paidOn: new Date() }, { new: true });
    res.json({ success: true, payroll });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});

module.exports = router;
