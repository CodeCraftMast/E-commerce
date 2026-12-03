import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import notify from '../useNotifaction';
import { updateReviewOnProduct } from './../../redux/actions/reviewAction';
const EditRateHook = (review) => {
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true)

    const [newRateValue, setNewRateValue] = useState(review.ratings);
    const [newRateText, setNewRateText] = useState(review.content);

    const [showEdit, setShowEdit] = useState(false);
    const handleCloseE = () => setShowEdit(false);
    const handleShowE = () => setShowEdit(true);

    const updateReview = useSelector(state => state.allReview.editReview);

    const OnChangeRateValue = (newValue)=>{
        setNewRateValue(newValue);
    }

    const onChangeRateText = (e)=>{
        setNewRateText(e.target.value);
    }

    const handelEdit = async ()=>{
        setLoading(true);
        await dispatch(updateReviewOnProduct( review._id, {
            ratings: newRateValue,
            content: newRateText
        } ));
        setLoading(false);
        handleCloseE();
    }

    useEffect(()=>{
        if(loading === false){
            if(updateReview?.status === 200){
                notify("تم تعديل التعليق بنجاح", "success");
                setTimeout(() => {
                    window.location.reload(false)
                }, 500);
            }else{
                notify("هناك مشكلة في عملية التعديل", "error");
            }
            
        }
    }, [loading]);

    return [showEdit, handleCloseE, handelEdit, handleShowE, onChangeRateText, newRateText, OnChangeRateValue, newRateValue]

}


export default EditRateHook;