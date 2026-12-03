import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { clearAllCartItem, deleteCartItem, updateCartItem } from '../../redux/actions/cartAction';
import notify from '../useNotifaction';


const DeleteCartHook = (productOfCart) => {

    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);

    const handleDeleteCart = async()=>{
        setLoading(true);
        await dispatch( clearAllCartItem());
        setLoading(false);

        window.location.reload(false);
    }

    //-----------------------delete item from cart--------------

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const handleDeleteItem = async()=>{
        await dispatch( deleteCartItem( productOfCart._id ));
        setShow(false);

        window.location.reload(false);
    }


    //------------------edit cart of products---------------
    const [itemCount, setItemCount] = useState(productOfCart?.quantity);

    const onChangeCount = (e) => {
        const value = e.target.value;

        const numericValue = parseInt(value, 10);

        if (value === "") {
          setItemCount("");
          return;
        }
        else if (isNaN(numericValue) || numericValue < 1) {
            setItemCount(1);
            return;
        }
        else if (numericValue > productOfCart?.product?.quantity) {
          notify("عفواً، لا يمكنك تجاوز الكمية المتوفرة في المخزن", "warn");
          setItemCount(productOfCart?.product?.quantity);
          return;
        }
      
        setItemCount(numericValue);
    }  


    const handleUpdateCart = async()=>{
        await dispatch(updateCartItem(productOfCart._id, {
            quantity: itemCount
        }));

        window.location.reload(false);
    }

    return[ handleDeleteCart, show, handleClose, handleShow, handleDeleteItem, itemCount, onChangeCount, handleUpdateCart ]
}

export default DeleteCartHook