const mongoose = require('mongoose');

const rateSchema = new mongoose.Schema({
  store: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true },
  purity: { type: String, enum: ['24K', '22K', '18K'], required: true },
  pricePerGram: { type: Number, required: true, min: 1 },
  makingChargePercent: { type: Number, required: true, min: 0, max: 40 },
}, { timestamps: true });

rateSchema.index({ store: 1, purity: 1 }, { unique: true });

module.exports = mongoose.model('Rate', rateSchema);
