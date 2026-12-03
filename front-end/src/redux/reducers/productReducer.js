import { GET_ALL_PRODUCT, GET_MORE_SOLD_PRODUCT, GET_HIGHTES_RATED_PRODUCT, GET_NEW_PRODUCT, GET_ALL_PRODUCT_CATEGORY, GET_ALL_PRODUCT_BRAND, GET_PRODUCT_DETALIS, GET_PRODUCT_SIMILAR, GET_ERROR, CREATE_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT } from '../type'

const inital = {
    product: [],
    updateProducts: [],
    allProductsArray: [],
    moreSoldProduct: [],
    highestRatedProduct: [],
    newProduct: [],
    allProductsOfCategory: [],
    allProductsOfBrand: [],
    oneProduct: [],
    ProductSimilar: [],
    deleteProduct: [],
    loading: true,
}
const productReducer = (state = inital, action) => {
    switch (action.type) {
        case GET_ALL_PRODUCT:
            return {
                ...state,
                allProductsArray: action.payload,
                loading: false
            }
        case GET_MORE_SOLD_PRODUCT:
            return {
                ...state,
                moreSoldProduct: action.payload,
                loading: false
            }
        case GET_HIGHTES_RATED_PRODUCT:
            return {
                ...state,
                highestRatedProduct: action.payload,
                loading: false
            }
        case GET_NEW_PRODUCT:
            return {
                ...state,
                newProduct: action.payload,
                loading: false
            }
        case GET_ALL_PRODUCT_CATEGORY:
            return {
                ...state,
                allProductsOfCategory: action.payload,
                loading: false
            }
        case GET_ALL_PRODUCT_BRAND:
            return {
                ...state,
                allProductsOfBrand: action.payload,
                loading: false
            }
        case GET_PRODUCT_SIMILAR:
            return {
                ...state,
                ProductSimilar: action.payload,
                loading: false
            }
        case GET_PRODUCT_DETALIS:
            return {
                oneProduct: action.payload,
                loading: false
            }
        case CREATE_PRODUCT:
            return {
                ...state,
                product: action.payload,
                loading: false
            }
        case UPDATE_PRODUCT:
            return {
                ...state,
                updateProducts: action.payload,
                loading: false
            }
        case DELETE_PRODUCT:
            return {
                ...state,
                deleteProduct: action.payload,
                loading: false
            }
        case GET_ERROR:
            return {
                ...state,
                loading: false,
                error: action.payload,
                /*loading: true,
                product: action.payload,*/
            }
        default:
            return state;
    }
}
export default productReducer;