const { check , body} = require('express-validator');
const slugify = require('slugify');
const validatorMiddleware = require('../../midelewares/validatorMiddleware');
const reviewModel = require("../../models/reviewModel");


exports.createReviewValidator = [
  check('title').optional(),
  check('ratings')
    .notEmpty()
    .withMessage('ratings value required')
    .isFloat({ min: 1, max: 5 })
    .withMessage('Ratings value must be between 1 to 5'),
  check('user').isMongoId().withMessage('Invalid User id format'),
  check('product')
    .isMongoId()
    .withMessage('Invalid Product id format')
    .custom((val, { req }) =>
      // Check if logged user create review before
      reviewModel.findOne({ user: req.user._id, product: req.body.product }).then(
        (review) => {
          console.log(review);
          if (review) {
            return Promise.reject(
              new Error('You already created a review before')
            );
          }
        }
      )
    ),
  validatorMiddleware,
];


exports.getReviewValidator = [
  // 1- rules
  check('id').isMongoId().withMessage('Invalid Review id format'),
  // 2- middleware
  validatorMiddleware
];


exports.updateReviewValidator = [
  check('id').isMongoId().withMessage('Invalid Review id format')
  .optional()
  .custom((value, { req }) =>
    // Check review ownership before update
    reviewModel.findById(value).then((review) => {
      if (!review) {
        return Promise.reject(new Error(`There is no review with id ${value}`));
      }
      if (review.user._id.toString() !== req.user._id.toString()) {
        return Promise.reject(
          new Error(`Your are not allowed to perform this action`)
        );
      }
    })
  ),
  validatorMiddleware
];


exports.deleteReviewValidator = [
  check('id').isMongoId().withMessage('Invalid Review id format')
  .custom((value, { req }) => {
    // Check review ownership before update
    if (req.user.role === 'user') {
      return reviewModel.findById(value).then((review) => {
        if (!review) {
          return Promise.reject(
            new Error(`There is no review with id ${value}`)
          );
        }

        if (review.user._id.toString() !== req.user._id.toString()) {
          return Promise.reject(
            new Error(`Your are not allowed to perform this action`)
          );
        }
      });
    }
    return true;
  }),
  validatorMiddleware
];