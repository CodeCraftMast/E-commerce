const { check } = require('express-validator');
const validatorMiddleware = require('../../midelewares/validatorMiddleware');

exports.getCouponValidator = [
  check('id').isMongoId().withMessage('Invalid Coupon id format'),
  validatorMiddleware,
];

exports.createCouponValidator = [
  check('name')
    .trim()
    .notEmpty().withMessage('Coupon name required')
    .isLength({ min: 2 }).withMessage('Too short Coupon name')
    .isLength({ max: 32 }).withMessage('Too long Coupon name'),

  check('expire')
    .notEmpty().withMessage('Coupon expire date required')
    .isISO8601().withMessage('Invalid date format')
    .custom((val) => {
      if (new Date(val) <= new Date()) {
        throw new Error('Expire date must be in the future');
      }
      return true;
    }),

  check('discount')
    .notEmpty().withMessage('Coupon discount required')
    .isInt({ min: 1, max: 500 }).withMessage('Discount must be between 1 and 500'),
    //.isFloat({ min: 1, max: 100 }).withMessage('Discount must be between 1 and 100'),

  validatorMiddleware,
];

exports.updateCouponValidator = [
  check('id').isMongoId().withMessage('Invalid Coupon id format'),

  check('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 32 }).withMessage('Coupon name must be between 2 and 32 characters'),

  check('expire')
    .optional()
    .isISO8601().withMessage('Invalid date format')
    .custom((val) => {
      if (new Date(val) <= new Date()) {
        throw new Error('Expire date must be in the future');
      }
      return true;
    }),

  check('discount')
    .optional()
    .isInt({ min: 1, max: 500 }).withMessage('Discount must be between 1 and 500'),
    //.isFloat({ min: 1, max: 100 }).withMessage('Discount must be between 1 and 100'),

  validatorMiddleware,
];

exports.deleteCouponValidator = [
  check('id').isMongoId().withMessage('Invalid Coupon id format'),
  validatorMiddleware,
];