import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProductWishList } from '../../redux/actions/wishListAction'
import { Container,Row } from 'react-bootstrap'
import Sections from '../Uitily/Sections'
import ProductCard from './ProductCard'


const CardProductsContainer = ({ title, btntitle, pathText, products }) => {

  const [user] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const dispatch = useDispatch();
  const wishList = useSelector(state => state.allAddToWishList.allWishList);

  useEffect(() => {
    if (user?.role === 'user') {
      dispatch(getProductWishList());
    }
  }, [dispatch, user]);


  const favProd = user?.role === 'user' && wishList?.data
    ? wishList.data.map(p => p._id)
    : [];
    

  return (
    <Container>
      <Sections title={title} btntitle={btntitle} pathText={pathText} />
      <Row className='my-2 d-flex justify-content-start'>
        {products?.map(item => (
          <ProductCard key={item._id} prod={item} favProd={favProd} />
        ))}
      </Row>
    </Container>
  );
}

export default CardProductsContainer;