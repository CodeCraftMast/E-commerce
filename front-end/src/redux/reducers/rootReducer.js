import {combineReducers} from 'redux'
import categoryReducer from './categoryReducer'
import brandReducer from './brandReducer'
import subCategoryReducer from './subCategoryReducer'
import productReducer from './productReducer'
import authReducer from './authReducer'
import reviewReducer from './reviewReducer'
import addToWishListReducer from './wishListReducer'
import couponReducer from './couponReducer'
import userAddressesReducer from '../reducers/userAddressesReducer'
import cartReducer from './cartReducer'

export default combineReducers ({
    allCategory: categoryReducer ,
    allBrand: brandReducer ,
    allSubCategory: subCategoryReducer ,
    allProduct: productReducer ,
    allAuth: authReducer ,
    allReview: reviewReducer ,
    allAddToWishList: addToWishListReducer ,
    allCoupons: couponReducer ,
    allAddress: userAddressesReducer ,
    allProductsOfCart: cartReducer
})