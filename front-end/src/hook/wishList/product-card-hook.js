import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addProductToWishList, removeProductToWishList } from './../../redux/actions/wishListAction';
import notify from './../../hook/useNotifaction';
import favoff from "../../assets/fav-off.png";
import favon from "../../assets/fav-on.png";


const ProductCardHook = (prod, favProd) => {
    const dispatch = useDispatch();

    let Fav = favProd.some((favoriteProd)=> favoriteProd === prod._id);

    const [favImg, setFavImg] = useState(favoff);
    const [isFav, setIsFav] = useState(Fav);
    const [loadingAdd, setLoadingAdd] = useState(true);
    const [loadingRemove, setLoadingRemove] = useState(true);

    const addToWishList = useSelector(state => state.allAddToWishList.addWishList);
    const removeProduct = useSelector(state => state.allAddToWishList.removeWishList);


    useEffect(() => {
        setIsFav(favProd.some(fitem => fitem === prod._id));
    }, [favProd]);


    const handelFav = ()=>{
        if(isFav === true){
            removeToWishListData();
        }else{
            addToWishListData();
        }
    }

    useEffect(() => {
        if (isFav === true) {
            setFavImg(favon);
        }else{
            setFavImg(favoff);
        }
    }, [isFav]);



    const addToWishListData = async ()=>{
        setIsFav(true);
        setFavImg(favon);

        setLoadingAdd(true);
        await dispatch(addProductToWishList({
            productId: prod._id
        }));
        setLoadingAdd(false);
    }

    const removeToWishListData = async ()=>{
        setIsFav(false);
        setFavImg(favoff);

        setLoadingRemove(true);
        await dispatch(removeProductToWishList(prod._id));
        setLoadingRemove(false);
    }


    useEffect(() => {
        if (loadingAdd === false) {
            console.log(addToWishList)
            if (addToWishList && addToWishList.status === 200) {
                notify("تمت اضافة المنتج الى قائمة المفضلة بنجاح", "success");
            } else if (addToWishList && addToWishList.status === 400) {
                notify("انت غير مسجل", "error");
            }
        }
    }, [loadingAdd]);


    useEffect(() => {
        if (loadingRemove === false) {
            console.log(removeProduct)
            if (removeProduct && removeProduct.status === "success") {
                notify("تم حذف المنتج من المفضلة بنجاح", "warn");
            } else if (removeProduct && removeProduct.status === 400) {
                notify("حدث خطأ عند ازالة المنتج من المفضلة", "error");
            }

        }
    }, [loadingRemove]);


    return [removeToWishListData, addToWishListData, handelFav, favImg]
}

export default ProductCardHook;