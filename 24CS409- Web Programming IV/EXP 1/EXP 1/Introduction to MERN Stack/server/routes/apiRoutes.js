const router = require('express').Router();
const { body, query, param } = require('express-validator');
const stores = require('../controllers/storeController');
const rates = require('../controllers/rateController');
const analytics = require('../controllers/analyticsController');
const validate = require('../middleware/validateMiddleware');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const purities = ['24K', '22K', '18K'];

router.get('/compare', [
  query('purity').optional().isIn(purities).withMessage('Purity must be 24K, 22K or 18K'),
  query('grams').optional().isFloat({ min: 0.1, max: 1000 }).withMessage('Weight must be between 0.1 and 1000 grams'),
], validate, rates.compare);

router.get('/stores', stores.list);
router.post('/stores', protect, adminOnly, [
  body('name').trim().isLength({ min: 2 }).withMessage('Store name is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
], validate, stores.create);
router.delete('/stores/:id', protect, adminOnly, [param('id').isMongoId().withMessage('Invalid store id')], validate, stores.remove);

router.put('/rates', protect, adminOnly, [
  body('store').isMongoId().withMessage('Choose a store'),
  body('purity').isIn(purities).withMessage('Choose a purity'),
  body('pricePerGram').isFloat({ min: 1 }).withMessage('Price must be a positive number'),
  body('makingChargePercent').isFloat({ min: 0, max: 40 }).withMessage('Making charge must be 0 to 40%'),
], validate, rates.upsert);

router.get('/analytics/summary', analytics.summary);
router.get('/analytics/trend', analytics.trend);
router.get('/analytics/stores', analytics.searchStores);

module.exports = router;
