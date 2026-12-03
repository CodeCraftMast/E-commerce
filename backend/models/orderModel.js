const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Order must be belong to user'],
    },
    cartItems: [
      {
        product: {
          type: mongoose.Schema.ObjectId,
          ref: 'Product',
        },
        quantity: Number,
        color: String,
        price: Number,
      },
    ],

    // قيمة الضريبة
    taxPrice: {
      type: Number,
      default: 0,
    },
    // عنوان الشحن
    shippingAddress: {
      details: String,
      phone: String,
      city: String,
      postalCode: String,
    },
    // مصاريف الشحن
    shippingPrice: {
      type: Number,
      default: 0,
    },
    totalOrderPrice: {
      type: Number,
    },
    paymentMethodType: {
      type: String,
      enum: ['card', 'cash'],
      default: 'cash',
    },
    // هل تم الدفع ؟
    isPaid: {
      type: Boolean,
      default: false,
    },
    // متى تم الدفع 
    paidAt: Date,
    // هل وصل المنتج ؟
    isDelivered: {
      type: Boolean,
      default: false,
    },
    // تاريخ وصول المنتج
    deliveredAt: Date,
  },
  { timestamps: true }
);

orderSchema.pre(/^find/, function (next) {
  this.populate({
    path: 'user',
    select: 'name profileImg email phone',
  }).populate({
    path: 'cartItems.product',
    select: 'title imageCover',
  });

  //next();
});

module.exports = mongoose.model('Order', orderSchema);