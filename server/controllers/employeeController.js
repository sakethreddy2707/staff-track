const Employee = require('../models/Employee');

exports.getEmployees = async (req, res) => {
  try {
    const { status, department, page = 1, limit = 12, q } = req.query;
    const query = {};
    if (status) query.status = status;
    if (department) query.department = department;
    if (q) query.$or = [{ firstName: new RegExp(q, 'i') }, { lastName: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }, { designation: new RegExp(q, 'i') }];
    const employees = await Employee.find(query).populate('department', 'name code').sort({ createdAt: -1 }).limit(limit * 1).skip((page - 1) * limit);
    const total = await Employee.countDocuments(query);
    res.json({ success: true, employees, total, pages: Math.ceil(total / limit) });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

exports.getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('department', 'name code').populate('manager', 'firstName lastName designation');
    if (!employee) return res.status(404).json({ success: false, message: 'Employee not found' });
    res.json({ success: true, employee });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

exports.createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json({ success: true, employee });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('department', 'name code');
    if (!employee) return res.status(404).json({ success: false, message: 'Employee not found' });
    res.json({ success: true, employee });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

exports.deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Employee removed' });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

exports.getStats = async (req, res) => {
  try {
    const [total, active, onLeave, terminated] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ status: 'active' }),
      Employee.countDocuments({ status: 'on-leave' }),
      Employee.countDocuments({ status: 'terminated' }),
    ]);
    res.json({ success: true, stats: { total, active, onLeave, terminated } });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};
