import { GET_ALL_PRODUCT, GET_MORE_SOLD_PRODUCT, GET_HIGHTES_RATED_PRODUCT, GET_NEW_PRODUCT, GET_PRODUCT_DETALIS, GET_PRODUCT_SIMILAR, GET_ALL_PRODUCT_CATEGORY, GET_ALL_PRODUCT_BRAND, GET_ERROR, CREATE_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT } from '../type'
import { useGetData } from '../../hooks/useGetData'
import { useInsertDataWithImage } from '../../hooks/useInsertData'
import { useInUpdateDataWithImage } from '../../hooks/useUpdateData'
import useDeleteData from '../../hooks/useDeleteData'


// create Product
export const createProduct = (formatData) => async (dispatch) => {
    try {
        const response = await useInsertDataWithImage('/api/v1/products', formatData);
        dispatch({
            type: CREATE_PRODUCT,
            payload: response,
            loading: true
        })
    } catch (e) {
        dispatch({
            type: GET_ERROR,
            payload: e.response,
        })
    }
}


//edit Product
export const editProduct = (id, body) => async (dispatch) => {
    try {
        console.log('ok');
        const response = await useInUpdateDataWithImage(`/api/v1/products/${id}`, body);
       
        dispatch({
            type: UPDATE_PRODUCT,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: UPDATE_PRODUCT,
            payload: e.response,
        })
    }
}


//get Product with limit
export const getAllProduct = (limit) => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?limit=${limit}`);

        dispatch({
            type: GET_ALL_PRODUCT,
            payload: response,
            loading: true
        })

    } catch (e) {
        dispatch({
            type: GET_ERROR,
            payload: "Error " + e,
        })
    }
}


//get all Product with pagination
export const getAllProductPage = (page = 1, limit = 12) => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?limit=${limit}&page=${page}`);

        dispatch({
            type: GET_ALL_PRODUCT,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: GET_ERROR,
            payload: "Error " + e,
        })
    }
}


//get all Product of query String
export const getAllProductSearch = (queryString) => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?${queryString}`);

        dispatch({
            type: GET_ALL_PRODUCT,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: GET_ERROR,
            payload: "Error " + e,
        })
    }
}


//get more sold Product
export const getMoreSoldProduct = () => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?sort=-sold`);

        dispatch({
            type: GET_MORE_SOLD_PRODUCT,
            payload: response,
            loading: true
        })

    } catch (e) {
        dispatch({
            type: GET_MORE_SOLD_PRODUCT,
            payload: e.response,
        })
    }
}


//get highest Rated Product
export const getHighestRatedProduct = () => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?sort=-ratingsAverage`);

        dispatch({
            type: GET_HIGHTES_RATED_PRODUCT,
            payload: response,
            loading: true
        })

    } catch (e) {
        dispatch({
            type: GET_HIGHTES_RATED_PRODUCT,
            payload: e.response,
        })
    }
}


//get new Product
export const getNewProduct = () => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?sort=-createdAt`);

        dispatch({
            type: GET_NEW_PRODUCT,
            payload: response,
            loading: true
        })

    } catch (e) {
        dispatch({
            type: GET_NEW_PRODUCT,
            payload: e.response,
        })
    }
}


//get one Product by id
export const getOneProduct = (poductId) => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products/${poductId}`);

        dispatch({
            type: GET_PRODUCT_DETALIS,
            payload: response,
            loading: true
        })

    } catch (e) {
        dispatch({
            type: GET_ERROR,
            payload: "Error " + e,
        })
    }
}


//get Products similar to the current product
export const getProductSimilar = (categoryId) => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?category=${categoryId}`);

        dispatch({
            type: GET_PRODUCT_SIMILAR,
            payload: response,
            loading: true
        })

    } catch (e) {
        dispatch({
            type: GET_ERROR,
            payload: "Error " + e,
        })
    }
}


//delete Product by id
export const deleteProduct = (poductId) => async (dispatch) => {
    try {
        const response = await useDeleteData(`/api/v1/products/${poductId}`);

        dispatch({
            type: DELETE_PRODUCT,
            payload: response,
            loading: true
        })

    } catch (e) {
        dispatch({
            type: GET_ERROR,
            payload: "Error " + e,
        })
    }
}


//get all Product by category with pagination
export const getAllProductsByCategory = (page = 1, limit = 12, categoryID) => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?limit=${limit}&page=${page}&category=${categoryID}`);

        dispatch({
            type: GET_ALL_PRODUCT_CATEGORY,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: GET_ALL_PRODUCT_CATEGORY,
            payload: e.response
        })
    }
}


//get all Product by brand with pagination
export const getAllProductsByBrand = (page = 1, limit = 12, BrandID) => async (dispatch) => {
    try {
        const response = await useGetData(`/api/v1/products?limit=${limit}&page=${page}&brand=${BrandID}`);

        dispatch({
            type: GET_ALL_PRODUCT_BRAND,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: GET_ALL_PRODUCT_BRAND,
            payload: e.response
        })
    }
}