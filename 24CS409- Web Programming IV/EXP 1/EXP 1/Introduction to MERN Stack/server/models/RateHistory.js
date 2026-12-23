const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  store: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true },
  purity: { type: String, required: true },
  pricePerGram: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

historySchema.index({ purity: 1, date: 1 });

module.exports = mongoose.model('RateHistory', historySchema);
