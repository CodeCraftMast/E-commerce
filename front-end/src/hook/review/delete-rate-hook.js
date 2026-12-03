import React, { useEffect, useState } from 'react';
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { deleteReviewOnProduct } from '../../redux/actions/reviewAction';

const DeleteRateHook = ( review ) => {
    const dispatch = useDispatch();

    const [isUser, setIsUser] = useState(false)
    const [loading, setLoading] = useState(true)

    const [showDelete, setShowDelete] = useState(false);
    const handleCloseD = () => setShowDelete(false);
    const handleShowD = () => setShowDelete(true);

    let user = JSON.parse(localStorage.getItem("user"));

    const deleteReview = useSelector(state => state.allReview.deleteReview);

    useEffect(()=>{
        if(review?.user?._id === user?.id){
            setIsUser(true);
        }
    }, []);

    const handelDelete = async ()=>{
        setLoading(true);
        await dispatch(deleteReviewOnProduct( review._id ));
        setLoading(false);
        handleCloseD();
    }

    useEffect(()=>{
        if(loading === false){
            if(deleteReview === ""){
                notify("تم حذف التعليق بنجاح", "success");
                setTimeout(() => {
                    window.location.reload(false)
                }, 500);
            }else{
                notify("هناك مشكلة في عملية الحذف", "error");
            }
            
        }
    }, [loading]);

    return [isUser, showDelete, handleCloseD, handelDelete, handleShowD]
}

export default DeleteRateHook;