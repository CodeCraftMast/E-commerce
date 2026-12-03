import React from 'react'
import { Row, Col } from 'react-bootstrap'
import { ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom'
import './style/style.css'
import ApplayCouponHook from '../../hook/cart/applay-coupon-hook'
import DeleteCartHook from '../../hook/cart/delete-cart-hook'


const CartCheckout = ( {productsNumber, totalCartPrice, totalPriceAfterDiscount} ) => {

    const [couponName, onChangeCoupon, handleSubmit] = ApplayCouponHook();
    const [ handleDeleteCart ] = DeleteCartHook();

    return (
        <Row className={`my-1 d-flex justify-content-center cart-checkout pt-3 ${totalPriceAfterDiscount >= 1 ? 'has-discount' : 'no-discount'}`}>
            <Col xs="12" className="d-flex  flex-column  ">
                <div className="d-flex  ">
                    <input
                        value={couponName}
                        onChange={onChangeCoupon}
                        className="copon-input d-inline text-center "
                        placeholder="كود الخصم"
                    />
                    <button onClick={handleSubmit} className="copon-btn d-inline ">تطبيق</button>
                </div>
                <div className="product-price w-100 my-3  border">{totalCartPrice} جنية</div>
                {
                    totalPriceAfterDiscount >= 1 ? (
                        <div>
                            <h6>السعر بعد الخصم</h6>
                            <div className="product-price w-100 my-3  border">{totalPriceAfterDiscount} جنية</div>
                        </div>
                    ): null
                }
                <Link
                    to="/order/paymethoud"
                    style={{ textDecoration: "none" }}
                    className="product-cart-add  d-inline ">
                        
                    <button className="product-cart-add w-100 px-2">اتمام الشراء</button>
                </Link>
                {
                    productsNumber === 0 ? null : ( 
                        <button  onClick={handleDeleteCart}  className="product-cart-add w-100 px-2  mt-2"> مسح العربة</button>
                    )
                }
            </Col>

            <ToastContainer />
        </Row>
    )
}

export default CartCheckout