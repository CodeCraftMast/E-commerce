import React, {useState} from 'react'
import { Col, Card, Row, Modal, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { deleteProduct } from '../../redux/actions/productsAction'
import './style/style.css'
import rate from '../../assets/rate.png'

const AdminAllProductsCard = ({ prod }) => {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const dispatch = useDispatch();

    const handelDelete = async () => {

        await dispatch(deleteProduct(prod._id))
        setShow(false);
        window.location.reload();
    }

    
    const truncateWords = (text, count = 6) => {
    if (!text) return "";
    const words = text.trim().split(/\s+/);
    return words.length > count
        ? words.slice(0, count).join(" ") + "..."
        : text;
    };

    return (
        <Col xs="6" sm="6" md="4" lg="3" className="d-flex">

            <Modal show={show} onHide={handleClose}>
                <Modal.Header >
                    <Modal.Title> <div className='font-button'>تاكيد الحذف</div></Modal.Title>
                </Modal.Header>
                <Modal.Body><div className='font-button'>هل انت متاكد من عملية الحذف للمنتج</div></Modal.Body>
                <Modal.Footer>
                    <Button className='font-button' variant="success" onClick={handleClose}>
                        تراجع
                    </Button>
                    <Button className='font-button' variant="dark" onClick={handelDelete}>
                        حذف
                    </Button>
                </Modal.Footer>
            </Modal>

            <Card  className="my-2  admin-card" >
                <Row className="d-flex justify-content-center px-2">
                    <Col className=" d-flex justify-content-between">
                        <div  onClick={handleShow}  className="d-inline item-delete-edit">ازاله</div>

                        <Link  to={`/admin/editproduct/${prod._id}`}  style={{textDecoration: 'none'}} >
                            <div className="d-inline item-delete-edit">تعديل</div>
                        </Link>
                        
                    </Col>
                </Row>
                <Link to={`/allproducts/${prod._id}`} style={{ textDecoration: "none" }}>
                    <div className='admin-card-img-container'>
                        <Card.Img  className='admin-card-img-style'  src={prod.imageCover || prod.images?.[0]} />
                    </div>

                    <Card.Body>
                        <Card.Title>
                            <div className='card-title1'>{prod.title}</div>
                        </Card.Title>
                        <Card.Text>
                            <div div className="card-title">{truncateWords(prod.description, 8)}</div>
                            <div className="d-flex justify-content-between">
                                <div className="d-flex"  style={{paddingTop: '5px'}}>
                                    <img  src={rate}  alt="rate"  className="rate-style" />
                                    <div className="card-rate mx-1">{prod.ratingsAverage || 0}</div>
                                </div>
                                <div className="d-flex"  style={{paddingTop: '20px', textAlign: 'center'}}>
                                    <div className="card-price">
                                        {
                                            prod.priceAfterDiscount >= 1 ? (
                                                <div>
                                                    {prod.priceAfterDiscount}

                                                    <span className='discount-style'>{prod.price}</span>
                                                </div>
                                            ) : prod.price
                                        }
                                    </div>
                                    <div className="card-currency mx-1">جنية</div>
                                </div>
                            </div>
                        </Card.Text>
                    </Card.Body>
                </Link>
            </Card>
        </Col>
    )
}

export default AdminAllProductsCard;