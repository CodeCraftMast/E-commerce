const express = require("express");

const {
  getCouponValidator,
  createCouponValidator,
  updateCouponValidator,
  deleteCouponValidator,
} = require('../utility/validators/couponValidator');

const { 
  createCoupon, 
  getCoupons, 
  getSpecificCoupon,
  updateCoupon,
  deleteCoupon
} = require("../services/couponService");

const authService = require('../services/authService');

const router = express.Router();

router.use(authService.protect, authService.allowedTo('admin', 'manager'));

router.route('/').post(createCouponValidator, createCoupon)
      .get(getCoupons);
      
router.route('/:id')
      .get(getCouponValidator, getSpecificCoupon)
      .put(updateCouponValidator, updateCoupon)
      .delete(deleteCouponValidator, deleteCoupon);



module.exports = router;