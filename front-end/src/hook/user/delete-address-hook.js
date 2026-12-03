import React, { useEffect, useState } from 'react';
import notify from './../useNotifaction';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUserAddress } from '../../redux/actions/userAddressesAction';


const DeleteAddressHook = ( id ) => {

    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);

    const [showDelete, setShowDelete] = useState(false);
    const handleCloseD = () => setShowDelete(false);
    const handleShowD = () => setShowDelete(true);

    const addresses = useSelector(state => state.allReview.deleteAddress);

    const handelDelete = async ()=>{
        setLoading(true);
        await dispatch(deleteUserAddress( id ));
        setLoading(false);

        handleCloseD();

        window.location.reload(false);
    }

    useEffect(()=>{
        if(loading === false){
            if(addresses){
                console.log( addresses.data );

                notify("تم حذف العنوان بنجاح", "success");
                setTimeout(() => {
                    window.location.reload(false)
                }, 500);
            }else{
                notify("هناك مشكلة في عملية الحذف", "error");
            }
            
        }
    }, [loading]);

    return [showDelete, handleCloseD, handelDelete, handleShowD]
}

export default DeleteAddressHook