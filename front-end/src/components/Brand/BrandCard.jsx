import React from 'react'
import { Col,Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import './style/BrandCard.css'


const BrandCard = ({BrandID, img}) => {
    
    return (
        <Col xs="6" sm="6" md="4" lg="2" className="my-2 d-flex justify-content-center">
        <Link  to={`/products/brand/${BrandID}`}  style={ {textDecoration: 'none'} }>
          <Card className="my-1  card-style">
            <Card.Img  className="img-card-style"  src={img} />
          </Card>
        </Link>
      </Col>
    )
}

export default BrandCard;