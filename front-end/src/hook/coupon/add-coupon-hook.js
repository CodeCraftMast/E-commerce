import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addCoupon } from '../../redux/actions/couponAction';
import notify from '../../hook/useNotifaction';


const AddCouponHook = () => {

    const dispatch = useDispatch();

    const [coupnName, setCouponeName] = useState('');
    const [couponDate, setCouponeDate] = useState('');
    const [couponValue, setCouponeValue] = useState('');
    const [loading , setLoading] = useState(true);

    const allCoupon = useSelector(state => state.allCoupons.addCoupon);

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

    const onSubmit = async ()=>{
        if(coupnName === '' || couponDate === '' || couponValue <= 0){
            notify('قم بإدخال البيانات المطلوبة', 'warn');
        }
        else{
            setLoading(true);
            await dispatch( addCoupon({
                name: coupnName,
                expire: couponDate,
                discount: couponValue
            }));
            setLoading(false);
        }
    }


    useEffect( ()=>{
        if(loading === false){
            
            setLoading(false);

            if(allCoupon.status === 201){
                notify('تمت الاضافة بنجاح', 'success');
                setCouponeName('');
                setCouponeDate('');
                setCouponeValue('');
            }
            else if(allCoupon.status === 400){
                notify('يجب ان لا تزيد قيمة الخصم عن 500 جنية', 'error');
            }
            else if(allCoupon.status === 403){
                notify('يجب ان يحتوي الاسم حرفين على الاقل', 'error');
            }
            else if(allCoupon.status === 500){
                notify('لقد تمت اضافة هذا الكوبون من قبل', 'error');
            }
        }
    }, [loading]);

  return [coupnName, couponDate, couponValue, onChangeName, onChangeDate, onChangeValue, onSubmit, allCoupon]
}

export default AddCouponHook;