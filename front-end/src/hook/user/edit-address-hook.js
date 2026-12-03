import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneUserAddress, editUserAddress } from '../../redux/actions/userAddressesAction';
import notify from '../../hook/useNotifaction';

const EditAddressHook = ( id ) => {

  const dispatch = useDispatch();

  const [alias, setAlias] = useState('');
  const [details, setDetails] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [loading , setLoading] = useState(true);
  const [loadingData , setLoadingData] = useState(true);

  const oneAddress = useSelector(state => state.allAddress.oneAddress);
  const allEditAddress = useSelector(state => state.allAddress.editAddress);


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


  useEffect(()=>{
    const get = async ()=>{
        setLoadingData(true);
        await dispatch( getOneUserAddress(id) );
        setLoadingData(false);
    }

    get();
  }, []);


   useEffect(()=>{
        if(loadingData === false){
            if(oneAddress && oneAddress.data && oneAddress.status === "success"){
                setAlias(oneAddress.data.alias);
                setDetails(oneAddress.data.details);
                setCity(oneAddress.data.city);
                setPostalCode(oneAddress.data.postalCode);
                setPhone(oneAddress.data.phone);
            }
        }
  }, [loadingData]); 


  const onSubmit = async ()=>{
    setLoading(true);
    await dispatch( editUserAddress(id, {
      alias,
      details,
      phone,
      city,
      postalCode
    }));
    setLoading(false);
  }


  useEffect( ()=>{
    if(loading === false){ 
        if(allEditAddress.status === 200){
            notify('تم التعديل بنجاح', 'success');
            setTimeout(() => {
              window.location.href = "/user/addresses";
            }, 2000);
        }
        else if(allEditAddress.status === 403){
            notify('يجب ان يحتوي الاسم حرفين على الاقل', 'error');
        }
        else if(allEditAddress.status === 500){
            notify('لقد تمت اضافة هذا الكوبون من قبل', 'error');
        }
    }
  }, [loading]);

  return [alias, details, phone, city, postalCode, onChangeAlias, onChangeDetails, onChangePhone, onChangeCity, onChangePostalCode, onSubmit, getOneUserAddress]
}

export default EditAddressHook;