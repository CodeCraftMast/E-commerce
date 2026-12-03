import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { ToastContainer } from 'react-toastify';
import AdminCoupnCard from './AdminCoupnCard';
import ShowCouponsHook from '../../hook/coupon/show-couponsp-hook';


const AdminAllCoupon = () => {

    const [ allCoupons ] = ShowCouponsHook();

    console.log(allCoupons);

  return (
    <div>
        <Row>
            <Col sm="10" className="">
                {
                    allCoupons ? (allCoupons.data?.map((item, index) => {
                        return <AdminCoupnCard key={index} coupon={item} />
                    })) : <h6>لا يوجد كوبونات حتى الان</h6>
                }
            </Col>
        </Row>

        <ToastContainer />
    </div>
  )
}

export default AdminAllCoupon