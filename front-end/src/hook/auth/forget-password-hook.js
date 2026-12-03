import React, { useEffect, useState } from 'react';
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'
import { forgotUserPassword } from '../../redux/actions/authAction';

const forgetPasswordHook = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const forgetPassword = useSelector(state => state.allAuth.forgetPassword);

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(true);

    const OnChangeEmail = (e)=>{
        setEmail(e.target.value);
    }

    const onSubmit = async()=>{
        if(email === ""){
            notify("من فضلك ادخل الايميل", "error");
            return;
        }

        localStorage.setItem('user-email', email);

        setLoading(true);
        await dispatch( forgotUserPassword({
            email
        }));
        setLoading(false);
    }

    useEffect(()=>{
        if(loading === false){
            console.log(forgetPassword);
            if (forgetPassword.data.message === 'Reset code sent to email') {
                notify("تم ارسال كود اعادة تعيين كلمة المرور الى الايميل", "success");
                setTimeout(() => {
                    //window.location.href = "/";
                    navigate("/user/verify-code");
                }, 2000);
            }else if(forgetPassword.data.message === `There is no user with that email ${email}`){
                notify("هذا الحساب غير مسجل لدينا", "error");
            }
        }
    }, [loading]);

    return [OnChangeEmail, email, onSubmit];
}

export default forgetPasswordHook;