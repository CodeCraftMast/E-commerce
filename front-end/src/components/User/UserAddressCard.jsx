import React from 'react'
import { Row, Col, Modal, Button } from 'react-bootstrap';
import { ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import './style/style.css'
import deleteicon from '../../assets/delete.png'
import DeleteAddressHook from '../../hook/user/delete-address-hook';


const UserAddressCard = ({ address }) => {

    const [showDelete, handleCloseD, handelDelete, handleShowD] = DeleteAddressHook( address._id );

    return (
        <div className="user-address-card my-3 px-2">

            <Modal show={showDelete} onHide={handleCloseD}>
                <Modal.Header >
                    <Modal.Title> <div className='font'>تاكيد الحذف</div></Modal.Title>
                </Modal.Header>
                <Modal.Body><div className='font'>هل انتا متاكد من عملية حذف العنوان</div></Modal.Body>
                <Modal.Footer>
                    <Button className='font-button' variant="success" onClick={handleCloseD}>
                        تراجع
                    </Button>
                    <Button className='font-button' variant="dark" onClick={handelDelete}>
                        حذف
                    </Button>
                </Modal.Footer>
            </Modal>

            <Row className="d-flex justify-content-between  ">
                <Col xs="1">
                    <div className="p-2">{address.alias}</div>
                </Col>
                <Col xs="4" className="d-flex d-flex justify-content-end">
                    <div className="d-flex p-2">
                        <div className="d-flex mx-2">
                            <i className="far fa-edit  edit-icon" ></i>
                            <Link to={`/user/edit-address/${address._id}`} style={{ textDecoration: "none" }}>
                                <p className="item-delete-edit"> تعديل</p>
                            </Link>
                        </div>
                        <div onClick={handleShowD} className="d-flex">
                            <img  alt=""  className="edit-icon"  src={deleteicon} />
                            <p className="item-delete-edit"> ازاله</p>
                        </div>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col xs="12">
                    <div className='address'>
                       {address.details}
                    </div>
                </Col>
            </Row>

            <Row className="mt-3">
                <Col xs="12" className="position-relative d-flex align-items-center">
                
                    {/* المدينة في البداية */}
                    <div className="d-flex">
                        <div className="address">
                            المدينة:
                        </div>
                        <div className="mx-2 address">
                            {address.city}
                        </div>
                    </div>
                
                    {/* الرمز في منتصف السطر */}
                    <div className="d-flex p-2 position-absolute start-50 translate-middle-x">
                        <div className="address  mx-2">
                            الرمز البريدي:
                        </div>
                        <div  className='address'>
                            {address.postalCode}
                        </div>
                    </div>
                
                </Col>
            </Row>

            <Row className="mt-3">
                <Col xs="12" className="d-flex">
                    <div className='address'>
                        رقم الهاتف:
                    </div>

                    <div className="mx-2  address">
                        {address.phone}
                    </div>
                </Col>
            </Row>

            <ToastContainer />
        </div>
    )
}

export default UserAddressCard;