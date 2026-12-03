import React from 'react'
import { Col,Row, Modal, Button } from 'react-bootstrap'
import './style/style.css'
import prodimg from '../../assets/product.jpg'
import rate from '../../assets/rate.png'
import deleteicon from '../../assets/delete.png'
import DeleteCartHook from '../../hook/cart/delete-cart-hook'


const CartItem = ({productOfCart}) => {

  const [ handleDeleteCart, show, handleClose, handleShow, handleDeleteItem, itemCount, onChangeCount, handleUpdateCart ] = DeleteCartHook(productOfCart);

  const truncateWords = (text, count = 6) => {
  if (!text) return "";
  const words = text.trim().split(/\s+/);
  return words.length > count
      ? words.slice(0, count).join(" ") + "..."
      : text;
  };

    return (
      <Col xs="12" className="cart-item-body my-2 d-flex px-2">

        <Modal show={show} onHide={handleClose}>
          <Modal.Header >
            <Modal.Title> <div className='font'>تاكيد الحذف</div></Modal.Title>
          </Modal.Header>
          <Modal.Body><div className='font'>هل انتا متاكد من حذف المنتج من العربة</div></Modal.Body>
          <Modal.Footer>
            <Button className='font-button' variant="success" onClick={handleClose}>
              تراجع
            </Button>
            <Button className='font-button' variant="dark" onClick={handleDeleteItem}>
              حذف
            </Button>
          </Modal.Footer>
        </Modal>

      <img  className='cart-img' src={productOfCart.product.imageCover || prodimg} alt="" />
      <div  className="w-100">
        <Row  className="justify-content-between">
          <Col sm="12" className=" d-flex flex-row justify-content-between">
            <div className="d-inline pt-2 cat-text">{productOfCart.product.category.name}</div>
            <div  onClick={handleShow}  className="d-flex pt-2  deleteicon-cursor" >
              <img src={deleteicon} alt="" className='deleteicon-size' />
              <div className="cat-text d-inline me-2">ازاله</div>
            </div>
          </Col>
        </Row>
        
        <Row className="justify-content-center mt-2">
          <Col>
            <h4>{productOfCart.product.title}</h4>
          </Col>
          <Col sm="12" className=" d-flex flex-row justify-content-start align-items-center">
            <div className="d-inline pt-2 cat-title">
              {truncateWords(productOfCart.product.description, 30)}
            </div>
            <span  className="d-flex align-items-center flex-shrink-0 me-2">
              <img className="img-rate rate" src={rate} alt="" />
              <div className="d-inline pt-2 cat-rate me-2">{productOfCart.product.ratingsAverage || 0}</div>
            </span>
          </Col>
        </Row>

        <Row>
          <Col sm="12" className="mt-1">
            <div className="cat-text d-inline">الماركة :</div>
            <div className="barnd-text d-inline mx-1">{productOfCart.product.brand.name}</div>
          </Col>
        </Row>
        <Row>
          <Col sm="12" className="mt-1 d-flex">
            {
              productOfCart.color === "" ? null :(
                <div
                className="color ms-2 border"
                style={{ backgroundColor: productOfCart.color }} ></div>
              )
            }
          </Col>
        </Row>

        <Row className="justify-content-between">
          <Col sm="12" className=" d-flex flex-row justify-content-between">
            <div className="d-inline pt-2 d-flex">
              <div className="cat-text mt-2  d-inline">الكميه</div>
              <input
                value={itemCount}
                onChange={onChangeCount}
                className="mx-2 text-center"
                type="number"
                style={{ width: "60px", height: "40px" }}
                min="1" 
                max={productOfCart?.product?.quantity} 
              />
              <Button onClick={handleUpdateCart} className='btn btn-dark' >تطبيق</Button>
            </div>
            <div className="d-inline pt-2 barnd-text">{productOfCart.price || 0} جنية</div>
          </Col>
        </Row>
      </div>
    </Col>
    )
}

export default CartItem;