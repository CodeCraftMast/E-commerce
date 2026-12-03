const reviewModel = require("../models/reviewModel");
const factory =  require("./handlersFactory");


// GET /api/v1/products/:productId/reviews
// create reviews under specific product
exports.setProductIdToBody = (req, res, next) => {
  // Nested route
  if (!req.body.product){  
    req.body.product = req.params.productId;
  } 
  if (!req.body.user){  
    req.body.user = req.user._id; 
  } 
  next();
};


// @desc    Create Reviews
// @route   POST  /api/v1/Reviews
// @access  Private User
exports.createReview = factory.createOne( reviewModel );


// Nested route
// find reviews of specific product
// GET /api/v1/products/:productId/reviews
exports.createFilterObj = (req, res, next) => {
  let filterObject = {};
  if (req.params.productId){
    filterObject = { product: req.params.productId };
  } 
  req.filterObj = filterObject;
  next();
};

// @desc    Get list of reviews
// @route   GET /api/v1/reviews
// @access  Public
exports.getReview = factory.getAll( reviewModel );


// @desc    Get specific Review by id
// @route   GET /api/v1/reviews/:id
// @access  Public
exports.getSpecificReview = factory.getOne( reviewModel );


// @desc    Update specific Review
// @route   PUT /api/v1/reviews/:id
// @access  Private
exports.updateReview = factory.updateOne( reviewModel );



// @desc    Delete specific Review
// @route   DELETE /api/v1/reviews/:id
// @access  Private/Protect/User-Admin-Manager
exports.deleteReview = factory.deleteOne( reviewModel );