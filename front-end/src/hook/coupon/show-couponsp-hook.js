import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCoupon } from '../../redux/actions/couponAction';


const ShowCouponsHook = (coupon) => {

  const dispatch = useDispatch();

  const allCoupons = useSelector(state => state.allCoupons.coupon);

  useEffect( ()=>{
    const get = async ()=>{
      await dispatch( getAllCoupon() );
    }

    get();
  }, []);


  //--------------handel show date of coupon-------------------

    const dateString = coupon?.expire;
    const formatDate = (dateString) => {
        const options = { year: "numeric", month: "numeric", day: "numeric" }
        return new Date(dateString).toLocaleDateString(undefined, options)
    }


  return [allCoupons, formatDate, dateString]
}

export default ShowCouponsHook