const jwt = require('jsonwebtoken');
const config = require('../config/env');
const User = require('../models/User');

async function protect(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ success: false, message: 'Please log in.' });
  try {
    const { id } = jwt.verify(token, config.jwtSecret);
    req.user = await User.findById(id);
    if (!req.user) return res.status(401).json({ success: false, message: 'User no longer exists.' });
    return next();
  } catch (_err) {
    return res.status(401).json({ success: false, message: 'Session expired or invalid.' });
  }
}

const adminOnly = (req, res, next) =>
  req.user.role === 'admin' ? next() : res.status(403).json({ success: false, message: 'Admin access only.' });

module.exports = { protect, adminOnly };
