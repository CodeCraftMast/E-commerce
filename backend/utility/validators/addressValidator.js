const { check, body } = require('express-validator');
const validatorMiddleware = require('../../midelewares/validatorMiddleware');
const userModel = require('../../models/userModel');

exports.addAddressValidator = [
  check('alias')
    .isLength({ min: 3 }).withMessage('must be at least 3 chars')
    .notEmpty().withMessage('alias required')
    .custom(async (val, { req }) => {
      const user = await userModel.findById(req.user._id);

      const aliasExists = user.addresses.some(
        (address) => address.alias === val
      );
    
      if (aliasExists) {
        throw new Error('Alias already exists');
      }
    
      return true;
    }),

  check('details')
    .notEmpty().withMessage('details is required')
    .isLength({ max: 1000 }).withMessage('Too long description'),

  check('phone')
    .notEmpty().withMessage('phone is required'),

  check('city')
    .notEmpty().withMessage('city is required'),

  check('postalCode')
    .notEmpty().withMessage('postalCode is required'),

    validatorMiddleware,
];


exports.deleteAddressValidator = [
  check('addressId').isMongoId().withMessage('Invalid ID formate')
    .custom(async (addressId, { req }) => {
      const user = await userModel.findById(req.user._id);

      // قبل حذف العنوان من القائمة يتأكد هل العنوان موجود فيها اصلا ام لا
      if (!user.addresses.id(addressId)) {
        throw new Error('address is not in your addresses');
      }

      return true;
    }),

  validatorMiddleware,
];