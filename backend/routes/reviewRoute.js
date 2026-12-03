const express = require("express");

const {
  getReviewValidator,
  createReviewValidator,
  updateReviewValidator,
  deleteReviewValidator,
} = require('../utility/validators/reviewValidator');

const { 
  createReview, 
  getReview, 
  getSpecificReview,
  updateReview,
  deleteReview,
  createFilterObj,
  setProductIdToBody
} = require("../services/reviewService");

const authService = require('../services/authService');

// mergeParams: Allow us to access parameters on other routers
// ex: We need to access productId from product router
const router = express.Router({ mergeParams: true });

router.route('/').post(authService.protect, authService.allowedTo('user'), setProductIdToBody, createReviewValidator, createReview)
      .get(createFilterObj, getReview);
router.route('/:id')
      .get(getReviewValidator, getSpecificReview)
      .put(authService.protect, authService.allowedTo('user'), updateReviewValidator, updateReview)
      .delete(authService.protect, authService.allowedTo('user', 'admin', 'manager'), deleteReviewValidator, deleteReview);



module.exports = router;