import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { applayCoupnCart } from '../../redux/actions/cartAction';
import notify from '../useNotifaction';


const ApplayCouponHook = () => {
    const dispatch = useDispatch();
    
    const [couponName, setCouponName] = useState('');
    const [loading, setLoading] = useState(true);

    const applayCoupn = useSelector(state => state.allProductsOfCart.applayCoupon);

    const onChangeCoupon = (event) => {
        event.persist();
        setCouponName(event.target.value);
    }

    const handleSubmit = async()=>{
        if(couponName === ""){
            notify("يرجى ادخال كود الخصم", "warn");
            return;
        }else{
            setLoading(true);
            await dispatch(applayCoupnCart({coupon: couponName}));
            setLoading(false);
            console.log(applayCoupn)
        }
    }

    useEffect(()=>{
        if(loading === false){
            console.log(applayCoupn)

            if(applayCoupn.status === 200){
                notify("تم تطبيق الكوبون", "success");
                setTimeout(() => {
                    window.location.reload(false);
                }, 1500);
            }
            else if(applayCoupn.status === 500){
                notify("هذا الكوبون منتهي الصلاحية او انه مستخدم من قبل", "error");
            }
        }
    }, [loading]);

    return[couponName, onChangeCoupon, handleSubmit]
}

export default ApplayCouponHook;