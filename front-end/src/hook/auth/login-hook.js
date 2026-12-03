import React, { useState, useEffect } from 'react';
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../../redux/actions/authAction';

const loginHook = () => {
    const dispatch = useDispatch();

    const userLogged = useSelector(state => state.allAuth.loginUser);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(true);
    const [isPress, setIsPress] = useState(false);

    const onChangeEmail = (e) => {
        setEmail(e.target.value)
    }
    const onChangePassword = (e) => {
        setPassword(e.target.value)
    }

    const validationValues = () => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if ( !emailRegex.test(email) ){
            notify("من فضلك ادخل الايميل الصحيح", "error")
            return false;
        }
        if( password === ""){
            notify("من فضلك ادخل كلمة المرور ", "error")
            return false;
        }

        return true;
    }

    const onSubmit = async () => {
        const isValid = validationValues();
        if (!isValid) return;

        setLoading(true);
        setIsPress(true);
        await dispatch(loginUser({
            email,
            password
        }));
        setLoading(false);
        setIsPress(false);
    }

    useEffect(()=>{
        if(loading === false){
            if(userLogged){
                console.log(userLogged)
                const token = userLogged?.data?.token;
                if (token) {
                    localStorage.setItem("token", token);
                    localStorage.setItem("user", JSON.stringify(userLogged.data.data));
                    notify("اهلا و سهلا بك", "success")
                    setTimeout(() => {
                        window.location.href = "/";
                    }, 2000);
                }
                else{
                    localStorage.removeItem("token");
                }

                const error1 = userLogged?.data?.errors;
                if (error1) {
                    if (userLogged.data.errors[0].msg === "Password must be at least 6 characters"){
                        localStorage.removeItem("token")
                        localStorage.removeItem("user")
                        notify("كلمة السر او الايميل خطا", "error")
                    }
                }

                const error2 = userLogged?.data?.message;
                if (error2 === "Cannot read properties of null (reading 'password')") { // اذا كان هناك خطأ في صيغة الايميل
                    localStorage.removeItem("token")
                    localStorage.removeItem("user")
                    notify("كلمة السر او الايميل خطا", "error")
                }
                if (error2 === "Incorrect email or password") {
                    localStorage.removeItem("token")
                    localStorage.removeItem("user")
                    notify("كلمة السر او الايميل خطا", "error")
                }

                setLoading(true)
            }
        }
    }, [loading]);

    return [email, password, loading, onChangeEmail, onChangePassword, onSubmit, isPress]

}

export default loginHook