const { check, body } = require('express-validator');
const validatorMiddleware = require('../../midelewares/validatorMiddleware');
const productModel = require('../../models/productModel');
const userModel = require('../../models/userModel');



exports.addProductToWishlistValidator = [
    check('productId')
        .isMongoId().withMessage('Invalid ID formate')
        .custom((productId) =>
          productModel.findById(productId).then((product) => {
            if (!product) {
              return Promise.reject(
                new Error(`No product for this id: ${productId}`)
              );
            }
          })
        ),

    validatorMiddleware,
];


exports.deleteProductValidator = [
  check('productId').isMongoId().withMessage('Invalid ID formate')
    .custom(async (productId, { req }) => {
      const user = await userModel.findById(req.user._id);

      if (!user.wishlist.includes(productId)) {
        throw new Error('Product is not in your wishlist');
      }

      return true;
    }),

  validatorMiddleware,
];