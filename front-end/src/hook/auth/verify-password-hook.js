import React, { useEffect, useState } from 'react';
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'
import { verifyCode } from '../../redux/actions/authAction';

const VerifyPasswordHook = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const verifyPasswordCode = useSelector(state => state.allAuth.verifyPassword);

    const [code, setCode] = useState('');
    const [loading, setLoading] = useState(true);

    const OnChangeCode = (e)=>{
        setCode(e.target.value);
    }

    const onSubmit = async()=>{
        if(code === ""){
            notify("من فضلك ادخل الكود", "error");
            return;
        }

        setLoading(true);
        await dispatch( verifyCode({
            resetCode: code
        }));
        setLoading(false);
    }

    useEffect(()=>{
        if(loading === false){
            console.log(verifyPasswordCode);
            if (verifyPasswordCode.data.status === "Success") {
                notify("كود التفعيل صحيح", "success");
                setTimeout(() => {
                    navigate("/user/reset-password");
                }, 2000);
            }else if(verifyPasswordCode.data.message === 'Reset code invalid or expired'){
                notify("هذا الكود غير صحيح او غير صالح", "error");
            }
        }
    }, [loading]);

    return [code, OnChangeCode, onSubmit];
}

export default VerifyPasswordHook;