const mongoose = require('mongoose');

module.exports = mongoose.model('Store', new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  city: { type: String, required: true, trim: true },
  address: { type: String, default: '', trim: true },
}, { timestamps: true }));
