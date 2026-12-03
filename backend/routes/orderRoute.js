const express = require("express");

const { 
  createCashOrder,
  filterOrderForLoggedUser,
  findAllOrders,
  findSpecificOrder,
  updateOrderToPaid,
  updateOrderToDelivered,
  checkoutSession
} = require("../services/orderService");

const authService = require('../services/authService');

const router = express.Router();

router.use(authService.protect);

router.route('/:cartId').post(authService.allowedTo('user'), createCashOrder);

router.route('/').get(authService.allowedTo('admin', 'manager', 'user'), filterOrderForLoggedUser, findAllOrders);

router.route('/:id').get(authService.allowedTo('admin', 'manager', 'user'), findSpecificOrder);

router.route('/:id/pay').put(authService.allowedTo('admin', 'manager'), updateOrderToPaid);
router.route('/:id/deliver').put(authService.allowedTo('admin', 'manager'), updateOrderToDelivered);

router.route('/checkout-session/:cartId').get(authService.allowedTo('user'), checkoutSession);


module.exports = router;