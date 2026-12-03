import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { getAllProductsByCategory } from './../../redux/actions/productsAction';


const ViewAllProductsCategoryHook = (catID) => {

    const dispatch = useDispatch();

    let limit = 12;
    const getProduct = async () => {
        await dispatch(getAllProductsByCategory(1, limit, catID))
    }

    useEffect(() => {
        getProduct()
    }, [])

    //when click pagination
    const onPress = async (page) => {
        await dispatch(getAllProductsByCategory(page, limit, catID))
    }

    const allProducts = useSelector((state) => state.allProduct.allProductsOfCategory)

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

export default ViewAllProductsCategoryHook;