const { v4: uuidv4 } = require('uuid');
const sharp = require("sharp");
const categoryModel = require("../models/categoryModel");
const factory =  require("./handlersFactory");
const asyncHandler = require('express-async-handler');
const { uploadSingleImage } = require('../midelewares/uploadImageMiddleware');



// Upload single image
exports.uploadCategoryImage = uploadSingleImage('image');

// Image processing
exports.resizeImage = asyncHandler(async (req, res, next) => {
  const filename = `category-${uuidv4()}-${Date.now()}.png`;

  await sharp(req.file.buffer)
    .resize(600, 600)
    .toFormat('png')
    .png({ quality: 95 })
    .toFile(`uploads/categories/${filename}`);

  // Save image into our db
  req.body.image = filename;

  next();
});


// @desc    Create category
// @route   POST  /api/v1/categories
// @access  Private
exports.createCategory = factory.createOne( categoryModel );


// @desc    Get list of categories
// @route   GET /api/v1/categories
// @access  Public
exports.getCategory = factory.getAll( categoryModel );


// @desc    Get specific category by id
// @route   GET /api/v1/categories/:id
// @access  Public
exports.getSpecificCategory = factory.getOne( categoryModel );


// @desc    Update specific category
// @route   PUT /api/v1/categories/:id
// @access  Private
exports.updateCategory = factory.updateOne( categoryModel );


// @desc    Delete specific category
// @route   DELETE /api/v1/categories/:id
// @access  Private factory
exports.deleteCategory = factory.deleteOne( categoryModel );