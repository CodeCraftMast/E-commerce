import { GET_ALL_REVIEW, GET_ALL_REVIEW_PRODUCT, GET_ONE_REVIEW, GET_ERROR, CREATE_REVIEW, UPDATE_REVIEW, DELETE_REVIEW } from '../type'

const inital = {
    createReview: [],
    allReviews: [],
    reviewsOfProduct: [],
    editReview: [],
    deleteReview: [],
    oneReview: [],
    loading: true,
}
const reviewReducer = (state = inital, action) => {
    switch (action.type) {
        case GET_ALL_REVIEW:
            return {
                ...state,
                allReviews: action.payload,
                loading: false,
            }
        case GET_ALL_REVIEW_PRODUCT:
            return {
                ...state,
                reviewsOfProduct: action.payload,
                loading: false,
            }
        case GET_ONE_REVIEW:
            return {
                oneReview: action.payload,
                loading: false,
            }
        case CREATE_REVIEW:
            return {
                ...state,
                createReview: action.payload,
                loading: false
            }
        case UPDATE_REVIEW:
            return {
                ...state,
                editReview: action.payload,
                loading: false
            }
        case DELETE_REVIEW:
            return {
                ...state,
                deleteReview: action.payload,
                loading: false
            }
        case GET_ERROR:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        default:
            return state;
    }
}

export default reviewReducer;