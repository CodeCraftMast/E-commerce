import React, { useEffect, useState } from 'react';
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { createReview } from '../../redux/actions/reviewAction';

const AddRateHook = (id) => {

    const dispatch = useDispatch();
    const [rateText, setRateText] = useState('');
    const [rateValue, setRateValue] = useState(0);
    const [loading, setLoading] = useState(true);

    const addReview = useSelector(state => state.allReview.createReview);

    const OnChangeRateText = (e) => {
        setRateText(e.target.value)
    }
    const OnChangeRateValue = (val) => {
        setRateValue(val)
    }

    let user = "";;
    if(localStorage.getItem("user") != null){
        user = JSON.parse(localStorage.getItem("user"));
    }

    ///when save rate 
    const onSubmit = async () => {
        if(rateValue === 0){
            notify("يرجى تقييم المنتج من 1 الى 5", 'warn');
        }
        if(rateText === ''){
            notify("يرجى ترك تعيق", 'warn');
        }

        if(rateValue && rateText){
            setLoading(true);
            await dispatch(createReview(id, {
                content: rateText,
                ratings: rateValue
            }));
            setLoading(false);
        }
        
    }

    useEffect(()=>{
        if(loading === false){
            if(addReview){
                console.log(addReview)
                setRateValue(0);
                setRateText('');

                if(addReview.status && addReview.status === 403){
                    notify("لا يمكن للمشرفين اضافة تعليق على المنتجات", 'error');
                }
                else if(addReview.status && addReview.status === 400){
                    notify("لا يمكنك التعليق مرة اخرى على نفس المنتج", 'error');
                }
                else if(addReview.status && addReview.status === 201){
                    notify("تمت اضافة التعليق بنجاح", "success");
                    setTimeout(() => {
                        window.location.reload(false)
                    }, 500);
                }
            }
        }
    }, [loading]);

    return [user, rateText, rateValue, OnChangeRateText, OnChangeRateValue, onSubmit]
}

export default AddRateHook;