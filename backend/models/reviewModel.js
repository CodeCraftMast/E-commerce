const mongoose = require('mongoose');
const Product = require('./productModel');

const reviewSchema = new mongoose.Schema(
  {
    content: {
      type: String,
    },
    ratings: {
      type: Number,
      min: [1, 'Min ratings value is 1.0'],
      max: [5, 'Max ratings value is 5.0'],
      required: [true, 'review ratings required'],
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Review must belong to user'],
    },

    // parent reference (one to many) --> استخدمناها لان هناك تعليقات كثيرة على المنتج الواحد
    product: {
      type: mongoose.Schema.ObjectId,
      ref: 'Product',
      required: [true, 'Review must belong to product'],
    },
  },
  { timestamps: true }
);

reviewSchema.pre(/^find/ , async function(){
  this.populate( {path: 'user' , select: 'name'} );
  this.populate( {path: 'product' , select: 'title'} );
});


// calculate average reatings by using aggregate
reviewSchema.statics.calcAverageRatingsAndQuantity = async function( productId ){

  console.log("Product ID:", productId);
  console.log("Product ID type:", typeof productId);

  const result = await this.aggregate([
    // Stage 1 : get all reviews in specific product
    {
      $match: { product: productId }
    },
    // Stage 2: Grouping reviews based on productID and calc avgRatings, ratingsQuantity
    {
      $group: {
        _id: '$product',
        avgRatings: { $avg: '$ratings' },
        ratingsQuantity: { $sum: 1 }      // { $sum: 1 } -> يجمع واحد على عدد التقييمات الاصلي كلما قام مستخدم بإضافة تعليق جديد
      }
    }
  ]);

  console.log("Aggregation result:", result);
  //console.log(result[0]);

  // show ratingsAverage and ratingsQuantity in product data
  if(result.length > 0){
    await Product.findByIdAndUpdate(productId, {
      ratingsAverage: result[0].avgRatings,
      ratingsQuantity: result[0].ratingsQuantity
    })
  }
  else{
    await Product.findByIdAndUpdate(productId, {
      ratingsAverage: 0,
      ratingsQuantity: 0
    })
  }
}

// "save" event
// excute calcAverageRatingsAndQuantity after save post(product) requist
reviewSchema.post('save', async function() {
  await this.constructor.calcAverageRatingsAndQuantity( this.product._id )
})

// "remove" event
// reviewSchema.post('remove', async function() {
reviewSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    await this.model.calcAverageRatingsAndQuantity(doc.product._id);
  }
});

module.exports = mongoose.model('Review', reviewSchema);