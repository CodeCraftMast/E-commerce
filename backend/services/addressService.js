const asyncHandler = require('express-async-handler');
const userModel = require("../models/userModel");


// @desc    Add address to user addresses list
// @route   POST /api/v1/addresses
// @access  Protected/User
exports.addAddress = asyncHandler(async (req, res, next) => {
    
    const user = await userModel.findByIdAndUpdate(req.user._id, {
        $addToSet: { addresses: req.body }
    },
    { new: true }
    );

    res.status(200).json({
        status: 'success',
        message: 'address added successfully.',
        data: user.addresses
    });
});


// @desc    Remove address from user addresses list
// @route   DELETE /api/v1/addresses/:addressId
// @access  Protected/User
exports.removeAddress = asyncHandler(async (req, res, next) => {
  
    const user = await userModel.findByIdAndUpdate(req.user._id, {
        $pull: { 
          addresses: { _id: req.params.addressId }
        }
    },
    { new: true }
    );

  res.status(200).json({
    status: 'success',
    message: 'address removed successfully.',
    data: user.addresses,
  });
});


// @desc    Get logged user addresses list
// @route   GET /api/v1/addresses
// @access  Protected/User
exports.getLoggedUserAddresses = asyncHandler(async (req, res, next) => {

  const user = await userModel.findById( req.user._id ).populate('addresses');

  res.status(200).json({
    status: 'success',
    results: user.addresses.length,
    data: user.addresses,
  });
});


// @desc    Get logged user one address
// @route   GET /api/v1/addresses/:addressId
// @access  Protected/User
exports.getUserOneAddress = asyncHandler(async (req, res, next) => {

  const user = await userModel.findById( req.user._id );

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const address = await user.addresses.id(req.params.addressId);

  if (!address) {
    res.status(404);
    throw new Error('address not found');
  }

  res.status(200).json({
    status: 'success',
    data: address,
  });
});


// @desc    Update user address
// @route   PUT /api/v1/addresses/:addressId
// @access  Protected/User
exports.updateAddress = asyncHandler(async (req, res, next) => {
    const user = await userModel.findById(req.user._id);

    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    const address = user.addresses.id(req.params.addressId);

    if (!address) {
        res.status(404);
        throw new Error('Address not found');
    }

    const { alias, details, phone, city, postalCode } = req.body;

    if (alias) address.alias = alias;
    if (details) address.details = details;
    if (phone) address.phone = phone;
    if (city) address.city = city;
    if (postalCode) address.postalCode = postalCode;

    await user.save();

    res.status(200).json({
        status: 'success',
        message: 'Address updated successfully',
        data: address
    });
});
