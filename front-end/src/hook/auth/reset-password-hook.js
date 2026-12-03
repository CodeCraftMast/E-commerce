import React, { useEffect, useState } from 'react';
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'
import { resetNewPassword } from '../../redux/actions/authAction';

const resetPasswordHook = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const resetPassword = useSelector(state => state.allAuth.resetPassword);

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(true);

    const OnChangePassword = (e)=>{
        setPassword(e.target.value);
    }

    const OnChangeConfirmPassword = (e)=>{
        setConfirmPassword(e.target.value);
    }

    const onSubmit = async()=>{
        if(password === ""){
            notify("من فضلك ادخل كلمه المرور", "error");
            return false;
        }

        if (password != confirmPassword) {
            notify("من فضلك تاكد من كلمه المرور", "error");
            return false;
        }

        setLoading(true);
        await dispatch( resetNewPassword({
            email: localStorage.getItem('user-email'),
            newPassword: password
        }));
        setLoading(false);
    }

    useEffect(()=>{
        if(loading === false){
            console.log(localStorage.getItem('user-email'));
            console.log(password);
            console.log(resetPassword);
            if (resetPassword.status === 200) {
                notify("تم تغيير كلمة المرور بنجاح", "success");
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
            }else if(resetPassword.data.status === "fail" || resetPassword.data.status === "error"){
                notify("فشل تغيير كلمة المرور", "error");
            }
        }
    }, [loading]);

    return [password, confirmPassword, , OnChangePassword, OnChangeConfirmPassword, onSubmit];
}

export default resetPasswordHook;