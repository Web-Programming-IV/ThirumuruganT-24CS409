const Rate = require('../models/Rate');
const RateHistory = require('../models/RateHistory');
const Store = require('../models/Store');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Minimum, maximum and average price for each purity
exports.summary = async (_req, res, next) => {
  try {
    const data = await Rate.aggregate([
      { $group: { _id: '$purity', stores: { $sum: 1 }, min: { $min: '$pricePerGram' }, max: { $max: '$pricePerGram' }, avg: { $avg: '$pricePerGram' } } },
      { $project: { _id: 0, purity: '$_id', stores: 1, min: 1, max: 1, avg: { $round: ['$avg', 2] } } },
      { $sort: { purity: -1 } },
    ]);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

// Average price per day
exports.trend = async (req, res, next) => {
  try {
    const data = await RateHistory.aggregate([
      { $match: { purity: String(req.query.purity || '22K') } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$date', timezone: 'Asia/Kolkata' } }, avg: { $avg: '$pricePerGram' } } },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, date: '$_id', avg: { $round: ['$avg', 2] } } },
    ]);
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

// Search, sort and paginate stores
exports.searchStores = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 3, 1), 50);
    const order = req.query.order === 'desc' ? -1 : 1;
    const rx = new RegExp(escapeRegex(String(req.query.search || '')), 'i');
    const [result] = await Store.aggregate([
      { $match: { $or: [{ name: rx }, { city: rx }] } },
      { $facet: {
        rows: [{ $sort: { name: order, _id: 1 } }, { $skip: (page - 1) * limit }, { $limit: limit }, { $project: { name: 1, city: 1, address: 1 } }],
        total: [{ $count: 'count' }],
      } },
    ]);
    const total = result.total[0]?.count || 0;
    res.json({ success: true, page, total, totalPages: Math.max(Math.ceil(total / limit), 1), data: result.rows });
  } catch (err) { next(err); }
};
