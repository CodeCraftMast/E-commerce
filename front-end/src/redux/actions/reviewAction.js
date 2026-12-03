import { GET_ALL_REVIEW, GET_ONE_REVIEW, GET_ERROR, CREATE_REVIEW, GET_ALL_REVIEW_PRODUCT, UPDATE_REVIEW, DELETE_REVIEW } from '../type'
import { useInsertData } from '../../hooks/useInsertData';
import { useInsUpdateData } from '../../hooks/useUpdateData';
import useDeleteData from '../../hooks/useDeleteData'
import { useGetDataToken } from '../../hooks/useGetData';


//create review
export const createReview = (prodID, body) => async (dispatch) => {
    try {
        const response = await useInsertData(`/api/v1/products/${prodID}/reviews`, body);

        dispatch({
            type: CREATE_REVIEW,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: CREATE_REVIEW,
            payload: e.response,
        })
    }
}


//get all Reviews to one product
export const getAllReviewProduct = (prodID, page, limit) => async (dispatch) => {
    try {
        const response = await useGetDataToken(`/api/v1/products/${prodID}/reviews?page=${page}&limit=${limit}`);

        dispatch({
            type: GET_ALL_REVIEW_PRODUCT,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: GET_ALL_REVIEW_PRODUCT,
            payload: e.response,
        })
    }
}

//edit review
export const updateReviewOnProduct = (reviewID, body) => async (dispatch) => {
    try {
        const response = await useInsUpdateData(`/api/v1/reviews/${reviewID}`, body);

        dispatch({
            type: UPDATE_REVIEW,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: UPDATE_REVIEW,
            payload: e.response,
        })
    }
}

//delete review
export const deleteReviewOnProduct = (reviewID) => async (dispatch) => {
    try {
        const response = await useDeleteData(`/api/v1/reviews/${reviewID}`);

        dispatch({
            type: DELETE_REVIEW,
            payload: response,
        })

    } catch (e) {
        dispatch({
            type: DELETE_REVIEW,
            payload: e.response,
        })
    }
}