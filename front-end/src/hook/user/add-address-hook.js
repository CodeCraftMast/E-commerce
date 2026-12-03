import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addUserAddress } from '../../redux/actions/userAddressesAction';
import notify from '../../hook/useNotifaction';


const AddAddressHook = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [alias, setAlias] = useState('');
    const [details, setDetails] = useState('');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [loading, setLoading] = useState(true);

    const addAddressArray = useSelector(state => state.allAddress.addUserAddress);

    const onChangeAlias = (event) => {
        event.persist();
        setAlias(event.target.value);
    }

    const onChangeDetails = (event) => {
        event.persist();
        setDetails(event.target.value);

    }

    const onChangePhone = (event) => {
        event.persist();
        setPhone(event.target.value);

    }

    const onChangeCity = (event) => {
        event.persist();
        setCity(event.target.value);

    }

    const onChangePostalCode = (event) => {
        event.persist();
        setPostalCode(event.target.value);

    }


    const onSubmit = async ()=>{
        if(alias === '' || details === '' || phone === '' || city === '' || postalCode === ''){
            notify('قم بإدخال البيانات المطلوبة', 'warn');
            return
        }
        else{
            setLoading(true);
            await dispatch( addUserAddress({
                alias,
                details,
                phone,
                city,
                postalCode
            }));
            setLoading(false);
        }
    }


    useEffect( ()=>{
        if(loading === false){
            const error = addAddressArray?.data?.errors;

            if(addAddressArray && addAddressArray.data.status === 'success'){
                notify('تمت الاضافة بنجاح', 'success');
                setTimeout(() => {
                    navigate('/user/addresses')
                }, 1000);
            }
            else if(error){
                if(addAddressArray.data.errors[0].msg === "Alias already exists"){
                    notify('اختر تسمية عنوان اخرى', 'error');
                }
                else{
                    notify('لا يمكن اضافة العنوان', 'error');
                }
            }
            else{
                notify('لا يمكن اضافة العنوان', 'error');
            }
        }
    }, [loading]);

  return [alias, details, phone, city, postalCode, onChangeAlias, onChangeDetails, onChangePhone, onChangeCity, onChangePostalCode, onSubmit, addAddressArray]
}

export default AddAddressHook;