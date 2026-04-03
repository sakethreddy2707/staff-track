const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  code: { type: String, required: true, unique: true, uppercase: true },
  head: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  description: { type: String },
  budget: { type: Number, default: 0 },
  location: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);
