const express = require("express");

const {
  getCategoryValidator,
  createCategoryValidator,
  updateCategoryValidator,
  deleteCategoryValidator,
} = require('../utility/validators/categoryValidator');

const { 
  createCategory, 
  getCategory, 
  getSpecificCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
  resizeImage
} = require("../services/categoryService");

const authService = require('../services/authService');

const subCategoryRoute = require('./subCategoryRoute');


const router = express.Router();

// Nested route 
router.use( '/:categoryId/subcategories' , subCategoryRoute);


router.route('/').post(authService.protect, authService.allowedTo('admin', 'manager'), uploadCategoryImage, createCategoryValidator, resizeImage, createCategory)
      .get(getCategory);
router.route('/:id')
      .get(getCategoryValidator, getSpecificCategory)
      .put(authService.protect, authService.allowedTo('admin', 'manager'), uploadCategoryImage, updateCategoryValidator, resizeImage, updateCategory)
      .delete(authService.protect, authService.allowedTo('admin'), deleteCategoryValidator, deleteCategory);


module.exports = router;