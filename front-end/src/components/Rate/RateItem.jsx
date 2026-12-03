import React, { useState } from 'react'
import { Row, Col, Modal, Button } from 'react-bootstrap'
import ReactStars from "react-rating-stars-component";
import { ToastContainer } from 'react-toastify'
import './style/style.css'
import rate from '../../assets/rate.png'
import deleteicon from '../../assets/delete.png'
import editicon from '../../assets/edit.png'
import DeleteRateHook from '../../hook/review/delete-rate-hook'
import EditRateHook from '../../hook/review/edit-rate-hook'

const RateItem = ({ review }) => {

    const [isUser, showDelete, handleCloseD, handelDelete, handleShowD] = DeleteRateHook(review);
    const [showEdit, handleCloseE, handelEdit, handleShowE, onChangeRateText, newRateText, OnChangeRateValue, newRateValue] = EditRateHook(review);

    let user = JSON.parse(localStorage.getItem("user"));

    const setting = {
      size: 20,
      count: 5,
      color: "#979797",
      activeColor: "#ffc107",
      value: newRateValue,
      a11y: true,
      isHalf: true,
      emptyIcon: <i className="far fa-star" />,
      halfIcon: <i className="fa fa-star-half-alt" />,
      filledIcon: <i className="fa fa-star" />,
      onChange: newValue => {
        OnChangeRateValue(newValue);
      }
    };

    return (
        <div>
            <Modal show={showDelete} onHide={handleCloseD}>
                <Modal.Header >
                    <Modal.Title> <div className='font-button'>تاكيد الحذف</div></Modal.Title>
                </Modal.Header>
                <Modal.Body><div className='font-button'>هل انت متاكد من  حذف هذا التقييم</div></Modal.Body>
                <Modal.Footer>
                    <Button className='font-button' variant="success" onClick={handleCloseD}>
                        تراجع
                    </Button>
                    <Button className='font-button' variant="dark" onClick={handelDelete}>
                        حذف
                    </Button>
                </Modal.Footer>
            </Modal>

            <Modal show={showEdit} onHide={handleCloseE}>
                <Modal.Header >
                    <Modal.Title> <div className='font-button'>تعديل التقييم</div></Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <ReactStars {...setting} />
                    <input onChange={onChangeRateText} value={newRateText} type='text' className='font w-100' style={{ border: 'none' }} />
                </Modal.Body>
                <Modal.Footer>
                    <Button className='font-button' variant="success" onClick={handleCloseE}>
                        تراجع
                    </Button>
                    <Button className='font-button' variant="dark" onClick={handelEdit}>
                        تعديل
                    </Button>
                </Modal.Footer>
            </Modal>

            <Row className="mt-3  style-margin">
                <Col className="d-felx me-5">
                    <div className="rate-name  d-inline ms-2">{review.user.name}</div>
                    <img className="img-rate" src={rate} alt="" />
                    <div className="cat-rate  d-inline  p-1 pt-2">{review.ratings}</div>
                </Col>
            </Row>
            <Row className="border-bottom mx-2">
                <Col className="d-felx me-4 pb-2">
                    <div className="rate-description  d-inline ms-2">
                       {review.content}
                    </div>
                </Col>
                <Col>
                    { 
                        user?._id === review?.user?._id ? (
                            <div className='d-inline d-flex justify-content-end'>
                                <img className="edit-rate"  onClick={handleShowE}  src={editicon} alt="edit" />
                                <img className="delete-rate"  onClick={handleShowD}  src={deleteicon} alt="delete" />
                            </div>
                        ) : null
                    }
                </Col>
            </Row>
            
            <ToastContainer />
        </div>
    )
}

export default RateItem;