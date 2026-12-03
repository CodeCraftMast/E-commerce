const express = require('express');

const {
  addProductToWishlistValidator,
  deleteProductValidator
} = require('../utility/validators/wishlistValidator');

const {
  addProductToWishlist,
  removeProductFromWishlist,
  getLoggedUserWishlist,
} = require('../services/wishlistService');

const authService = require('../services/authService');


const router = express.Router();

router.use(authService.protect, authService.allowedTo('user'));

router.route('/').post(addProductToWishlistValidator, addProductToWishlist).get(getLoggedUserWishlist);

router.delete('/:productId', deleteProductValidator, removeProductFromWishlist);

module.exports = router;