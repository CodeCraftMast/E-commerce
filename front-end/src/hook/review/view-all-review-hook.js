import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllReviewProduct } from '../../redux/actions/reviewAction';

const viewAllReviewHook = (id) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  const allReview = useSelector((state)=> state.allReview.reviewsOfProduct);

  if(allReview){
    console.log(allReview);
  }

  useEffect(()=>{
    setLoading(true);
    dispatch(getAllReviewProduct(id, 1, 4));
    setLoading(false);
  }, []);

  const onPress = async (page)=>{
    await dispatch(getAllReviewProduct(id, page, 4));
  }

  return [allReview, onPress]
}

export default viewAllReviewHook;