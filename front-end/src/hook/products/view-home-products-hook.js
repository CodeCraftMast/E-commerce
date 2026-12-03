import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getHighestRatedProduct, getMoreSoldProduct, getNewProduct } from '../../redux/actions/productsAction';

const viewHomeProductsHook = () => {

    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch( getMoreSoldProduct() );
        dispatch( getHighestRatedProduct() );
        dispatch( getNewProduct() );
    }, []);

    const soldProducts = useSelector((state)=> state.allProduct.moreSoldProduct);
    const ratedProducts = useSelector((state)=> state.allProduct.highestRatedProduct);
    const newProducts = useSelector((state)=> state.allProduct.newProduct);

    let moreSold = [];
    if(soldProducts?.data){
        moreSold = soldProducts.data.slice(0, 6);
    }
    else{
        moreSold = [];
    }


    let highestRated = [];
    if(ratedProducts?.data){
        highestRated = ratedProducts.data.slice(0, 6);
    }
    else{
        highestRated = [];
    }


    let newProd = [];
    if(newProducts?.data){
        newProd = newProducts.data.slice(0, 6);
    }
    else{
        newProd = [];
    }

    return [ moreSold, highestRated, newProd ];
}

export default viewHomeProductsHook;