const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'stafftrack_secret', { expiresIn: '7d' });

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    if (await User.findOne({ email })) return res.status(400).json({ success: false, message: 'Email already registered' });
    const user = await User.create({ name, email, password, role: role || 'hr' });
    res.status(201).json({ success: true, token: generateToken(user._id), user });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    res.json({ success: true, token: generateToken(user._id), user });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

exports.getMe = async (req, res) => res.json({ success: true, user: req.user });
