import { Card, Col } from 'react-bootstrap'
import { ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom';
import './style/Products.css';
import rate from './.././../assets/rate.png'
import ProductCardHook from '../../hook/wishList/product-card-hook';


const ProductCard = ( { prod, favProd } ) => {

  const [removeToWishListData, addToWishListData, handelFav, favImg] = ProductCardHook( prod, favProd );
  
  const truncateWords = (text, count = 6) => {
  if (!text) return "";
  const words = text.trim().split(/\s+/);
  return words.length > count
      ? words.slice(0, count).join(" ") + "..."
      : text;
  };

  return (
    <Col xs="6" sm="6" md="4" lg="2" className="d-flex">
      <Card className="my-2 style-card">
          <div className='card-img-container'>
            <Link to={`/allproducts/${prod._id}`}  className="link-style" >
              <Card.Img  className='card-img-style'  src={prod.imageCover || prod.images?.[0]} />
            </Link>
          </div>

          <div className="d-flex justify-content-end mx-2">
            <img src={favImg}  alt="favof"  onClick={handelFav}  className="text-center favof-style" />
          </div>
 
          <Card.Body  style={{paddingTop: '0px'}}>
            <Card.Title>
                <div className='card-title1'>{prod.title}</div>
            </Card.Title>

            <Card.Text as="div">
              <div className="card-title">{truncateWords(prod.description, 6)}</div>
            
              <div className="d-flex flex-column gap-1">
                <div className="d-flex align-items-center">
                  <img src={rate} alt="rate" className="rate-style" />
                  <div className="card-rate mx-1">{prod.ratingsAverage || 0}</div>
                </div>
            
                <div className="d-flex">
                  <div className="card-price">
                    {prod.priceAfterDiscount >= 1 ? (
                      <>
                        {prod.priceAfterDiscount}
                        <span className="discount-style">{prod.price}</span>
                      </>
                    ) : (
                      prod.price
                    )}
                  </div>
                  <div className="card-currency mx-1">جنية</div>
                </div>
              </div>
            </Card.Text>
          </Card.Body>
      </Card>
      
      <ToastContainer />
    </Col>
  )
}

export default ProductCard;
