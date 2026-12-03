import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getAllUserCartItems } from '../../redux/actions/cartAction';


const GetAllUserCartHook = () => {
    const dispatch = useDispatch();

    const [productsNum, setProductsNum] = useState(0);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const get = async ()=>{
            setLoading(true);
            await dispatch( getAllUserCartItems() );
            setLoading(false);
        }

        get();
    }, []);

    const Cart = useSelector( state => state.allProductsOfCart.getAllUserCart);

    useEffect(()=>{
        if(loading === false){
            if(Cart && Cart.status === 'success'){
                setProductsNum(Cart.numOfCartItems);
                setProducts(Cart.data.cartItems);
                console.log(Cart)
            }else{
                setProductsNum(0);
                setProducts([]);
            }
        }
    }, [loading]);
    

    return[ productsNum, products, Cart ]
}

export default GetAllUserCartHook;