const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  designation: { type: String, required: true },
  employmentType: { type: String, enum: ['full-time', 'part-time', 'contract', 'intern'], default: 'full-time' },
  status: { type: String, enum: ['active', 'inactive', 'on-leave', 'terminated'], default: 'active' },
  joinDate: { type: Date, required: true },
  salary: { type: Number, required: true },
  manager: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  address: { type: String },
  skills: [{ type: String }],
  avatar: { type: String, default: '' },
  performance: { type: Number, min: 1, max: 5, default: 3 },
}, { timestamps: true });

employeeSchema.pre('save', function (next) {
  if (!this.employeeId) this.employeeId = `EMP-${Date.now().toString().slice(-6)}`;
  next();
});

module.exports = mongoose.model('Employee', employeeSchema);
