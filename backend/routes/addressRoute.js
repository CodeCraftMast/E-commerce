const express = require('express');

const {
  addAddressValidator,
  deleteAddressValidator
} = require('../utility/validators/addressValidator');

const {
  addAddress,
  removeAddress,
  getLoggedUserAddresses,
  getUserOneAddress,
  updateAddress
} = require('../services/addressService');

const authService = require('../services/authService');


const router = express.Router();

router.use(authService.protect, authService.allowedTo('user'));

router.route('/').post(addAddressValidator, addAddress).get(getLoggedUserAddresses);

router.route('/:addressId').get(getUserOneAddress);

router.route('/:addressId').put(updateAddress);

router.delete('/:addressId', deleteAddressValidator, removeAddress);

module.exports = router;