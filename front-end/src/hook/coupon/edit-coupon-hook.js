import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { editCoupon, getOneCoupon } from '../../redux/actions/couponAction';
import notify from '../../hook/useNotifaction';


const EditCouponHook = ( id ) => {

  const dispatch = useDispatch();

  const [couponName, setCouponeName] = useState('');
  const [couponDate, setCouponeDate] = useState('');
  const [couponValue, setCouponeValue] = useState('');
  const [loading , setLoading] = useState(true);
  const [loadingData , setLoadingData] = useState(true);

  const oneCoupon = useSelector(state => state.allCoupons.oneCoupon);
  const allEditCoupon = useSelector(state => state.allCoupons.editCoupon);

  const onChangeName = (e)=>{
      e.persist();
      setCouponeName(e.target.value);
  }

  const onChangeDate = (e)=>{
      e.persist();
      setCouponeDate(e.target.value);
  }

  const onChangeValue = (e)=>{
      e.persist();
      setCouponeValue(e.target.value);
  }


  useEffect(()=>{
    const get = async ()=>{
        setLoadingData(true);
        await dispatch( getOneCoupon(id) );
        setLoadingData(false);
    }

    get();
  }, []);


  const formatDate = (dateString) => {
      if (!dateString) return '';
      const date = new Date(dateString);
      if (Number.isNaN(date.getTime())) return '';
      return date.toISOString().split('T')[0];
  };

  useEffect(()=>{
    if(loadingData === false){
        setCouponeName(oneCoupon.data.name);
        setCouponeDate( formatDate(oneCoupon.data.expire) );
        setCouponeValue(oneCoupon.data.discount);
    }
  }, [loadingData]);


  const onSubmit = async ()=>{
    setLoading(true);
    await dispatch( editCoupon(id, {
      name: couponName,
      expire: couponDate,
      discount: couponValue
    }));
    setLoading(false);
  }

  useEffect( ()=>{
    if(loading === false){
        if(allEditCoupon.status === 200){
            notify('تم التعديل بنجاح', 'success');
            setTimeout(() => {
              window.location.href = "/admin/allcoupons";
            }, 2000);
        }
        else if(allEditCoupon.status === 400){
          console.log(allEditCoupon)
          notify('يجب ان لا تزيد قيمة الخصم عن 500 جنية', 'error');
        }
        else if(allEditCoupon.status === 403){
          notify('يجب ان يحتوي الاسم حرفين على الاقل', 'error');
        }
        else if(allEditCoupon.status === 500){
          notify('لقد تمت اضافة هذا الكوبون من قبل', 'error');
        }
    }
  }, [loading]);

  return [couponName, couponDate, couponValue, onChangeName, onChangeDate, onChangeValue, onSubmit]
}

export default EditCouponHook;