import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addProductToCart } from '../../redux/actions/cartAction';
import notify from '../useNotifaction';

const AddToCartHook = (id, item) => {

    const dispatch = useDispatch();

    const [indexColor, setIndexColor] = useState('');
    const [colorText, setColorText] = useState('');
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(true);

    const productCart = useSelector( state => state.allProductsOfCart.addToCart);

    const colorClick = (index, color) => {
        setIndexColor(index)
        setColorText(color)
    }

    const onChangeQty = (e) => {
        const value = e.target.value;

        const numericValue = parseInt(value, 10);

        if (value === "") {
          setQty("");
          return;
        }
        else if (isNaN(numericValue) || numericValue < 1) {
            setQty(1);
            return;
        }
        else if (numericValue > item.quantity) {
          notify("عفواً، الكمية المطلوبة غير متوفرة في المخزون", "warn");
          setQty(item.quantity);
          return;
        }
      
        setQty(numericValue);
    }   

    const addProduct = async ()=>{
        const finalQty = (!qty || isNaN(Number(qty))) ? 1 : Number(qty);

        setLoading(true);
        await dispatch( addProductToCart({
            productId: id,
            quantity: finalQty,
            color: colorText
        }));
        setLoading(false);
    }

    //add product to cart
    const addToCartHandel = async ()=>{
        if(item.colors.length && item.colors.length > 0){
            if(colorText === ""){
                notify("عليك اختيار لون المنتج", "warn");
            }else{
                await addProduct();
            }
        }
        else{
            await addProduct();
        }
    }

    useEffect(()=>{
        if(loading === false){
            console.log(productCart);
            
            if(productCart?.status === 200){
                notify("تمت اضافة المنتج الى السلة", "success");
                setTimeout(() => {
                    window.location.reload(false);
                }, 1000);
            }else{
                notify("فشل اضافة المنتج الى السلة", "error");
            }
        }
    }, [loading]);

    return [colorClick, indexColor, qty, onChangeQty, addToCartHandel]
}

export default AddToCartHook;