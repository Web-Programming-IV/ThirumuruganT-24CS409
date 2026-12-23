const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/env');
const User = require('../models/User');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });
const sign = (u) => jwt.sign({ id: u._id }, config.jwtSecret, { expiresIn: '1d' });

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash }); // role is always "user"
    res.status(201).json({ success: true, token: sign(user), user: publicUser(user) });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: String(req.body.email).toLowerCase() }).select('+passwordHash');
    if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    return res.json({ success: true, token: sign(user), user: publicUser(user) });
  } catch (err) { return next(err); }
};

exports.me = (req, res) => res.json({ success: true, user: publicUser(req.user) });
