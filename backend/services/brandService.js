const brandModel = require("../models/brandModel");
const factory =  require("./handlersFactory");
const asyncHandler = require('express-async-handler');

const { v4: uuidv4 } = require('uuid');
const sharp = require("sharp");
const { uploadSingleImage } = require('../midelewares/uploadImageMiddleware');


// Upload single image
exports.uploadBrandImage = uploadSingleImage('image');

// Image processing
exports.resizeImage = asyncHandler(async (req, res, next) => {

  const filename = `brand-${uuidv4()}-${Date.now()}.jpeg`;   //brand-${id}-${Date.now()}.jpeg

  // sharp -> to provide buffer in memory storage
  await sharp(req.file.buffer)
    .resize(600, 600)
    .toFormat('jpeg')
    .jpeg({ quality: 95 })
    .toFile(`uploads/brands/${filename}`);

  // Save image name into our db
  req.body.image = filename;

  next();
});


// @desc    Create Brands
// @route   POST  /api/v1/brands
// @access  Private
exports.createBrand = factory.createOne( brandModel );


// @desc    Get list of brands
// @route   GET /api/v1/brands
// @access  Public
exports.getBrand = factory.getAll( brandModel );


// @desc    Get specific Brand by id
// @route   GET /api/v1/brands/:id
// @access  Public
exports.getSpecificBrand = factory.getOne( brandModel );


// @desc    Update specific Brand
// @route   PUT /api/v1/brands/:id
// @access  Private
exports.updateBrand = factory.updateOne( brandModel );


// @desc    Delete specific Brand
// @route   DELETE /api/v1/brands/:id
// @access  Private
exports.deleteBrand = factory.deleteOne( brandModel );