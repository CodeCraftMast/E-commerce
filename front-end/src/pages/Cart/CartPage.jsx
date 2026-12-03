import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import '../style/Style.css';
import '../../components/Products/style/ProductDetalis.css';
import CartItem from '../../components/Cart/CartItem';
import CartCheckout from '../../components/Cart/CartCheckout';
import GetAllUserCartHook from '../../hook/cart/get-all-user-cart-hook';

const CartPage = () => {

  const [ productsNum, products, Cart ] = GetAllUserCartHook();

  return (
    <Container  className='page-height'>
        <Row>
            <div  className='cart-title mt-4'>عربة التسوق</div>
        </Row>

        <Row  className='d-flex justify-content-center'>
            <Col  xs='12' md='9'>
              {
                products?.map((item, index)=>(
                  <CartItem  key={item._id}  productOfCart={item} />
                ))
              }
            </Col>

            <Col  xs='6' md='3'>
              <CartCheckout  productsNumber={productsNum}  totalCartPrice={Cart?.data?.totalCartPrice}  totalPriceAfterDiscount={Cart?.data?.totalPriceAfterDiscount} />
            </Col>
        </Row>
    </Container>
  )
}

export default CartPage;