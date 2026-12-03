import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row } from 'react-bootstrap';
import CardProductsContainer from '../Products/CardProductsContainer';
import { getProductWishList } from '../../redux/actions/wishListAction';


const UserFavoriteProducts = () => {

    const dispatch = useDispatch();

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const getToWishListProduct = useSelector(state => state.allAddToWishList.allWishList); 

    useEffect(()=>{
        const get = async ()=>{
            setLoading(true);
            await dispatch( getProductWishList() );
            setLoading(false);
        }

        get();
    }, []);


    useEffect(()=>{
        if(loading === false){
            setItems(getToWishListProduct.data);
        }
    }, [loading]);


    return (
        <div>
            <div className="admin-content-text pb-4">قائمة المفضلة</div>
            <Row className='justify-content-start'>
                {
                    items.length <=0 ? ( 
                        <h4>لا توجد منتجات في المفضلة لديك</h4>
                    ) : <CardProductsContainer  products={items}  title=""  btntitle="" />
                }
            </Row>
        </div>
    )
}

export default UserFavoriteProducts;