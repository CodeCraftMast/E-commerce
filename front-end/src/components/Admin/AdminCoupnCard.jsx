import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button, Col, Modal, Row } from 'react-bootstrap';
import './style/style.css';
import deleteicon from '../../assets/delete.png';
import { deleteCoupon } from '../../redux/actions/couponAction';
import ShowCouponsHook from '../../hook/coupon/show-couponsp-hook';
import { Link } from 'react-router-dom';


const AdminCoupnCard = ({ coupon }) => {

    const [allCoupons, formatDate, dateString] = ShowCouponsHook(coupon);

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const dispatch = useDispatch();

    const handelDelete = async () => {

        await dispatch(deleteCoupon(coupon._id))
        setShow(false);
        window.location.reload();
    }

    return (
        <div className="user-address-card my-3 px-2">


            <Modal show={show} onHide={handleClose}>
                <Modal.Header >
                    <Modal.Title> <div className='font'>تاكيد الحذف</div></Modal.Title>
                </Modal.Header>
                <Modal.Body><div className='font'>هل انتا متاكد من عملية الحذف للكوبون</div></Modal.Body>
                <Modal.Footer>
                    <Button className='font-button' variant="success" onClick={handleClose}>
                        تراجع
                    </Button>
                    <Button className='font-button' variant="dark" onClick={handelDelete}>
                        حذف
                    </Button>
                </Modal.Footer>
            </Modal>



            <Row className="d-flex justify-content-between">
                <Col xs="1" className='coupon-name'>
                    <div className="p-2">اسم الكوبون: <span>{coupon.name}</span></div>
                </Col>
                <Col xs="4" className="d-flex d-flex  justify-content-end  coupon-edit">
                    <div className="d-flex p-2">
                        <Link to={`/admin/editcoupon/${coupon._id}`}  style={ {textDecoration: 'none'} }>
                            <div  className="d-flex mx-2">
                                <i className="far fa-edit  edit-icon" ></i>
                                    <p className="item-delete-edit"> تعديل</p>
                            </div>
                        </Link>

                        <div  onClick={handleShow}  className="d-flex ">
                            <img  alt=""  className="edit-icon"  src={deleteicon} />
                            <p className="item-delete-edit"> ازاله</p>
                        </div>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col xs="12">
                    <div className='address'>
                        تاريخ الانتهاء: {formatDate(dateString)}
                    </div>
                </Col>
            </Row>

            <Row className="mt-3">
                <Col xs="12" className="d-flex">
                    <div className='address'>
                        قيمة الخصم: 
                    </div>

                    <div className="mx-2  address">
                       {coupon.discount} جنية
                    </div>
                </Col>
            </Row>
        </div>
    )
}

export default AdminCoupnCard