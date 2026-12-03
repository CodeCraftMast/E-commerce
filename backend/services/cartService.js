const asyncHandler = require("express-async-handler");
const ApiError = require("../utility/apiError");
const productModel = require('../models/productModel');
const cartModel = require('../models/cartModel');
const couponModel = require('../models/couponModel');



const calcTotalCartPrice = (cart)=>{
  let totalPrice = 0;
  cart.cartItems.forEach((item) => {
    totalPrice += item.quantity * item.price;
  });

  cart.totalCartPrice = totalPrice;
  cart.totalPriceAfterDiscount = undefined;
  return totalPrice;
}

// @desc    Add product to  cart
// @route   POST /api/v1/cart
// @access  Private/User
exports.addProductToCart = asyncHandler( async(req, res, next)=>{
    const {productId, quantity, color} = req.body;

    const product = await productModel.findById( productId );
    let cart = await cartModel.findOne({ user: req.user._id });

    if( !cart ){
        cart = await cartModel.create({
            user: req.user._id,
            cartItems: [{ product: productId, quantity: quantity || 1, color, price: product.price }]
        });
    } else {
        // product exist in cart, update product quantity
        const productIndex = cart.cartItems.findIndex(
          (item) => item.product.toString() === productId && item.color === color
        );

        if (productIndex > -1) {
          const cartItem = cart.cartItems[productIndex];
          if(quantity){
            cartItem.quantity += quantity;
          }else{
            cartItem.quantity += 1;
          }
          

          cart.cartItems[productIndex] = cartItem;
        } else {
          // product not exist in cart,  push product to cartItems array
          cart.cartItems.push({ product: productId, quantity, color, price: product.price });
        }
    }

    // Calculate total cart price
    calcTotalCartPrice( cart );

    await cart.save();

    res.status(200).json({
      status: 'success',
      message: 'Product added to cart successfully',
      numOfCartItems: cart.cartItems.length,
      data: cart,
      product: product
    });
});


const populateCart = async (cart) => {
  await cart.populate({
    path: 'cartItems.product',
    select: 'title description price priceAfterDiscount imageCover images colors ratingsAverage ratingsQuantity category brand quantity'
  });

  return cart;
};

// @desc    Get logged user cart
// @route   GET /api/v1/cart
// @access  Private/User
exports.getLoggedUserCart = asyncHandler(async (req, res, next) => {
  const cart = await cartModel.findOne({ user: req.user._id });

  if (!cart) {
    return next(
      new ApiError(`There is no cart for this user id : ${req.user._id}`, 404)
    );
  }

  // Get product details for all cart items
  await populateCart(cart);

  res.status(200).json({
    status: 'success',
    numOfCartItems: cart.cartItems.length,
    data: cart,
  });
});


// @desc    Update specific cart item quantity
// @route   PUT /api/v1/cart/:itemId
// @access  Private/User
exports.updateCartItemQuantity = asyncHandler(async (req, res, next) => {
  const { quantity } = req.body;

  const cart = await cartModel.findOne({ user: req.user._id });
  if (!cart) {
    return next(new ApiError(`there is no cart for user ${req.user._id}`, 404));
  }

  let itemIndex = cart.cartItems.findIndex(
    (item) => item._id.toString() === req.params.itemId
  );

  if(itemIndex > -1){
    const itemOfCart = cart.cartItems[itemIndex];
    itemOfCart.quantity = quantity;

    cart.cartItems[itemIndex] = itemOfCart;
  } else {
    return next(
      new ApiError(`there is no item for this id :${req.params.itemId}`, 404)
    );
  }

  // Calculate total cart price
  calcTotalCartPrice( cart );

  await cart.save();

  res.status(200).json({
    status: 'success',
    message: 'update Product quantity successfully',
    numOfCartItems: cart.cartItems.length,
    data: cart,
  });
});


// @desc    Remove specific cart item
// @route   DELETE /api/v1/cart/:itemId
// @access  Private/User
exports.removeSpecificCartItem = asyncHandler(async (req, res, next) => {
  const cart = await cartModel.findOneAndUpdate(
    { user: req.user._id },
    {
      $pull: { cartItems: { _id: req.params.itemId } }
    },
    { new: true }
  );

  // Calculate total cart price
  calcTotalCartPrice( cart );

  await cart.save();

  res.status(200).json({
    status: 'success',
    message: 'delete Product from cart successfully',
    numOfCartItems: cart.cartItems.length,
    data: cart,
  });
});


// @desc    clear logged user cart
// @route   DELETE /api/v1/cart
// @access  Private/User
exports.clearCart = asyncHandler(async (req, res, next) => {
  await cartModel.findOneAndDelete({ user: req.user._id });
  res.status(204).send();
});


// @desc    Apply coupon on logged user cart
// @route   PUT /api/v1/cart/applyCoupon
// @access  Private/User
exports.applyCoupon = asyncHandler(async (req, res, next) => {
  const userId = req.user._id;
  const now = new Date();

  // 1) Get logged user cart to get total cart price
  const cart = await cartModel.findOne({ user: userId });
  if (!cart || cart.cartItems.length === 0) {
    return next(new ApiError('Cart is empty or not found', 404));
  }

  // 2) Get coupon based on coupon name
  const coupon = await couponModel.findOne({
    name: req.body.coupon,
    expire: { $gt: now }
  });

  if (!coupon) {
    return next(new ApiError('Coupon is invalid or expired', 400));
  }

  // 3)
  const alreadyUsed = coupon.usedBy.some(
    (id) => id.toString() === userId.toString()
  );

  if (alreadyUsed) {
    return res.status(400).json({
      status: 'fail',
      message: 'You have already used this coupon',
    });
  }

  // 4)
  const updatedCoupon = await couponModel.findOneAndUpdate(
    {
      _id: coupon._id,
      expire: { $gt: new Date() },
      usedBy: { $ne: userId },
    },
    {
      $addToSet: { usedBy: userId },
    },
    { new: true }
  );

  if (!updatedCoupon) {
    return res.status(400).json({
      status: 'fail',
      message: 'Coupon is expired or already used',
    });
  }

  // 5) Calculate price after priceAfterDiscount
  const totalPriceAfterDiscount = ( cart.totalCartPrice - coupon.discount ).toFixed(2);

  cart.totalPriceAfterDiscount = totalPriceAfterDiscount;
  await cart.save();

  res.status(200).json({
    status: 'success',
    numOfCartItems: cart.cartItems.length,
    data: cart,
  });
});