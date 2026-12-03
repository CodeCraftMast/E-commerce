const { validationResult } = require('express-validator');


// @desc  Finds the validation errors in this request and wraps them in an object with handy functions
const validatorMiddleware = (req, res, next) => {

  // 1. يجب أولاً جلب الأخطاء من الـ request وتخزينها في متغير اسمه errors
  const errors = validationResult(req);

  // 2. التحقق مما إذا كانت هناك أخطاء
  if (!errors.isEmpty()) {
    //console.log(errors)
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = validatorMiddleware;