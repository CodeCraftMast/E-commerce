import React, { useState, useEffect } from 'react'
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { createNewUser } from '../../redux/actions/authAction';

const registerHook = () => {
    const dispatch = useDispatch();

    const user = useSelector(state => state.allAuth.createUser);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(true);

    const onChangeName = (e) => {
        setName(e.target.value)
    }
    const onChangeEmail = (e) => {
        setEmail(e.target.value)
    }
    const onChangePhone = (e) => {
        setPhone(e.target.value)
    }
    const onChangePassword = (e) => {
        setPassword(e.target.value)
    }
    const onChangeConfirmPassword = (e) => {
        setConfirmPassword(e.target.value)
    }


    const validationValues = () => {
        if (name === "") {
            notify("من فضلك ادخل اسم المستخدم", "error")
            return false;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if ( !emailRegex.test(email) ){
            notify("من فضلك ادخل الايميل الصحيح", "error")
            return false;
        }

        const egyptRegex = /^(\+20|0020|0)?1[0125][0-9]{8}$/;
        const saudiRegex = /^(\+966|00966|0)?5[0-9]{8}$/;
        if ( !egyptRegex.test(phone) && !saudiRegex.test(phone) ){
            notify("من فضلك ادخل رقم هاتف صحيح", "error");
            return false;
        }

        if(password === ""){
            notify("من فضلك ادخل كلمه المرور", "error");
            return false;
        }

        if (password != confirmPassword) {
            notify("من فضلك تاكد من كلمه المرور", "error");
            return false;
        }

        return true;
    }

    //save data
    const onSubmit = async () => {
        const isValid = validationValues();
        if (!isValid) return;

        setLoading(true);
        await dispatch(createNewUser({
            name,
            email,
            phone,
            password,
            passwordConfirm: confirmPassword
        }));
        setLoading(false);
    }

    useEffect(()=>{
        if(loading === false){
            if(user){
                console.log(user)
                const token = user?.data?.token;
                if (token) {
                    localStorage.setItem("token", token);
                    localStorage.setItem("user", JSON.stringify(user.data.data));
                    notify("تم تسجيل الحساب بنجاح", "success")
                    setTimeout(() => {
                        window.location.href = '/user/home';
                    }, 2000);
                }

                const error = user?.data?.errors;
                if (error) {
                    if (user.data.errors[0].msg === "E-mail already in user"){
                        notify("هذا الايميل مسجل من قبل", "error")
                    }
                }
                if (error) {
                    if (user.data.errors[0].msg === "Password must be at least 6 characters")
                    {
                        notify("يجب ان لا تقل كلمه السر عن 6 احرف او ارقام", "error")
                    }
                }
            }
        }
    }, [loading]);

    return [name, email, phone, password, confirmPassword, onChangeName, onChangeEmail, onChangePhone, onChangePassword, onChangeConfirmPassword, onSubmit]
}

export default registerHook