const Store = require('../models/Store');
const Rate = require('../models/Rate');
const RateHistory = require('../models/RateHistory');
const { calculatePrice } = require('../services/priceService');
const { emitRateUpdate } = require('../services/socketService');

// GET /api/compare?purity=22K&grams=10 - cheapest store first
exports.compare = async (req, res, next) => {
  try {
    const purity = req.query.purity || '22K';
    const grams = Number(req.query.grams || 10);
    const rates = await Rate.find({ purity }).populate('store');
    const data = rates
      .filter((r) => r.store)
      .map((r) => ({
        store: r.store.name,
        city: r.store.city,
        pricePerGram: r.pricePerGram,
        makingChargePercent: r.makingChargePercent,
        ...calculatePrice(r.pricePerGram, r.makingChargePercent, grams),
      }))
      .sort((a, b) => a.total - b.total);
    const savings = data.length > 1 ? Math.round((data[data.length - 1].total - data[0].total) * 100) / 100 : 0;
    res.json({ success: true, purity, grams, savings, data });
  } catch (err) { next(err); }
};

// PUT /api/rates - admin adds or updates one store's rate
exports.upsert = async (req, res, next) => {
  try {
    const { store, purity, pricePerGram, makingChargePercent } = req.body;
    const found = await Store.findById(store);
    if (!found) return res.status(404).json({ success: false, message: 'Store not found.' });
    const rate = await Rate.findOneAndUpdate(
      { store, purity },
      { pricePerGram, makingChargePercent },
      { returnDocument: 'after', upsert: true, runValidators: true }
    );
    await RateHistory.create({ store, purity, pricePerGram });
    emitRateUpdate({ store: found.name, purity, pricePerGram: rate.pricePerGram });
    return res.json({ success: true, data: rate });
  } catch (err) { return next(err); }
};
