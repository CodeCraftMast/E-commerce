import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import avatar from '../../assets/avatar.png'
import { createBrand } from '../../redux/actions/brandAction'
import notify from '../../hook/useNotifaction'



export const AddBrandHook = () => {
    const dispatch = useDispatch();

    const [img , setImg] = useState(avatar);
    const [name , setName] = useState('');
    const [selectedFile , setSelectedFile] = useState(null);
    const [loading , setLoading] = useState(true);
    const [isPress , setIsPress] = useState(false);

    const onChangeName = (event) => {
        event.persist();
        setName(event.target.value);
    }

    // when image change save it
    const onImageChange = (event)=>{
        if(event.target.files && event.target.files[0]){
            setImg(URL.createObjectURL(event.target.files[0]));
            setSelectedFile(event.target.files[0]);
        }
    }

    const res = useSelector(state => state.allBrand.brand);

    // save data in DB
    const handleSubmit = async (event)=>{
        event.preventDefault();  

        if(name === '' || selectedFile === null){
            notify('ادخل البيانات', 'warn');
            return;
        }
        else{
            const formData = new FormData();
            formData.append("name", name);
            formData.append("image", selectedFile);

            setIsPress(true);
            await dispatch(createBrand(formData));
            setLoading(false);
        }
    }

    useEffect( ()=>{
        if(loading === false){
            setImg(avatar);
            setName('');
            setSelectedFile(null);
            setLoading(true);
            setIsPress(false);
            if(res.status === 201){
                notify('تمت الاضافة بنجاح', 'success');
            }
            else if(res.status === 400){
                notify('يجب ان يحتوي الاسم حرفين على الاقل', 'error');
            }
            else{
                notify('هناك مشكلة في عملية الاضافة', 'error');
                console.log(res.status)
            }  
        }
    }, [loading]);


  return [img, name, loading, isPress, onImageChange, handleSubmit, onChangeName];
}

export default AddBrandHook;