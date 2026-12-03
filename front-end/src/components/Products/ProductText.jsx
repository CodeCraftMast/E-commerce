import React from 'react'
import { Row,Col } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import './style/Products.css';
import './style/ProductDetalis.css'
import rate from '../../assets/rate.png'
import viewProductsDetalisHook from '../../hook/products/view-products-detalis-hook';
import AddToCartHook from '../../hook/cart/add-to-cart-hook';


const ProductText = () => {

  const { id } = useParams();
  const [item, images, category, brand] = viewProductsDetalisHook( id );
  const [colorClick, indexColor, qty, onChangeQty, addToCartHandel] = AddToCartHook(id, item);

    return (
        <div>
      <Row className="mt-2">
        <div className="cat-text">{category.name}</div>
      </Row>
      <Row>
        <Col md="8">
          <div className="cat-title d-inline">
            {item.title}
            <img className="img-rate" src={rate} alt="" />
            <div className="cat-rate d-inline mx-3">{item.ratingsAverage || 0}</div>
          </div>
        </Col>
      </Row>
      <Row>
        <Col md="8" className="mt-4">
          <div className="cat-text d-inline">الماركة :</div>
          <div className="barnd-text d-inline mx-1">{brand.name}</div>
        </Col>
      </Row>
      <Row>
        <Col md="8" className="mt-1 d-flex">
          {
            item.colors ? (
              item.colors.map((color, index)=>(
                <div
                  onClick={ ()=> colorClick(index, color) }
                  key={index}
                  className="color ms-2"
                  style={{ backgroundColor: color, 
                           border: indexColor === index ? '3px solid white' : 'none' 
                  }}>
                </div>
              ))
            ) : null
          }
        </Col>
      </Row>

      <Row>
        <Col md="8" className="mt-4">
          <div className="cat-text d-inline">الكمية :</div>
          <div className="barnd-text d-inline mx-1">{item.quantity}</div>
        </Col>
      </Row>
      
      <Row>
        <Col md="4" className="mt-3">
          <div className="cat-text mb-2">اختر الكمية:</div>
          <input 
            type="number" 
            className="form-control qty-width" 
            min="1" 
            max={item.quantity} 
            value={qty} 
            onChange={onChangeQty}
            placeholder={item.quantity}
          />
        </Col>
      </Row>

      <Row className="mt-4">
        <div className="cat-text">المواصفات :</div>
      </Row>

      <Row className="mt-2">
        <Col md="10">
          <div className="product-description d-inline">
            {item.description}
          </div>
        </Col>
      </Row>
      
      <Row className="mt-4">
        <Col md="12">
            {
              item.priceAfterDiscount >= 1 ? (
                <div className="product-price d-inline px-3 py-3 border">
                  {item.priceAfterDiscount}
                    
                  <span className='discount-style'  style={{fontSize: '12px'}}>{item.price}</span> جنية
                </div>
              ) : (
                <div className="product-price d-inline px-3 py-3 border">
                  { `${item?.price} جنية` }
                </div>
              )
            }

          <div  onClick={addToCartHandel}  className="product-cart-add px-3 py-3 d-inline mx-3">اضف للعربة</div>
        </Col>
      </Row>
    </div>
    )
}

export default ProductText;