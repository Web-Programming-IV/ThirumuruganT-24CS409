const router = require('express').Router();
const { body } = require('express-validator');
const auth = require('../controllers/authController');
const validate = require('../middleware/validateMiddleware');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isString().isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
], validate, auth.register);

router.post('/login', [
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isString().notEmpty().withMessage('Password is required'),
], validate, auth.login);

router.get('/me', protect, auth.me);

module.exports = router;
