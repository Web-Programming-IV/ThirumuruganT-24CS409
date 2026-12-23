const Store = require('../models/Store');
const Rate = require('../models/Rate');
const RateHistory = require('../models/RateHistory');

exports.list = async (_req, res, next) => {
  try {
    res.json({ success: true, data: await Store.find().sort({ name: 1 }) });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, city, address } = req.body;
    res.status(201).json({ success: true, data: await Store.create({ name, city, address }) });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const store = await Store.findByIdAndDelete(req.params.id);
    if (!store) return res.status(404).json({ success: false, message: 'Store not found.' });
    await Promise.all([Rate.deleteMany({ store: store._id }), RateHistory.deleteMany({ store: store._id })]);
    return res.json({ success: true });
  } catch (err) { return next(err); }
};
