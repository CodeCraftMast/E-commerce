import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { getAllProductsByBrand } from '../../redux/actions/productsAction';


const ViewAllProductsBrandHook = (brandID) => {

    const dispatch = useDispatch();

    let limit = 12;
    const getProduct = async () => {
        await dispatch(getAllProductsByBrand(1, limit, brandID))
    }

    useEffect(() => {
        getProduct()
    }, [])

    //when click pagination
    const onPress = async (page) => {
        await dispatch(getAllProductsByBrand(page, limit, brandID));
    }

    const allProducts = useSelector((state) => state.allProduct.allProductsOfBrand);

    console.log(allProducts)
    let items = []; 
    let pagination = [];
    try {
        if (allProducts?.data)
            items = allProducts.data;
        else
            items = []
    } catch (e) { }
    try {
        if (allProducts?.paginatResult?.numberOfPages)
            pagination = allProducts.paginatResult.numberOfPages;
        else
            pagination = []
    } catch (e) { }


    return [items, pagination, onPress]
}

export default ViewAllProductsBrandHook;