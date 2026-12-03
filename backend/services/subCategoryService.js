const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const subCategoryModel = require("../models/subCategoryModel");
const ApiError = require("../utility/apiError");
const apiFeatures = require("../utility/apiFeatures");
const factory =  require("./handlersFactory");


// GET /api/v1/categories/:categoryId/subcategories
// create subcategories under specific category
exports.setCategoryIdToBody = (req, res, next) => {
  // Nested route
  if (!req.body.category){
    req.body.category = req.params.categoryId;
  } 
  next();
};


exports.createSubCategory = factory.createOne( subCategoryModel );


// Nested route
// find subcategories of specific category
// GET /api/v1/categories/:categoryId/subcategories
exports.createFilterObj = (req, res, next) => {
  let filterObject = {};
  if (req.params.categoryId){
    filterObject = { category: req.params.categoryId };
  } 
  req.filterObj = filterObject;
  next();
};


exports.getSubCategory = factory.getAll( subCategoryModel );


exports.getSpecificSubCategory = factory.getOne( subCategoryModel );


exports.updateSubCategory = factory.updateOne( subCategoryModel );


exports.deleteSubCategory = factory.deleteOne( subCategoryModel );