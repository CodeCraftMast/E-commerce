import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import '../Uitily/style/NavbarLogin.css'
import '../Products/style/ProductDetalis.css'
import './style/style.css'
import rate from '../../assets/rate.png'
import Pagination from '../Uitily/Pagination';
import RateItem from './RateItem';
import RatePost from './RatePost';
import viewAllReviewHook from '../../hook/review/view-all-review-hook'
import { useParams } from 'react-router-dom'


const RateContainer = ({ rateAvg, rateQty }) => {
  const { id } = useParams();
  const [allReview, onPress] = viewAllReviewHook(id);
  console.log(allReview);

  return (
    <Container className='rate-container'>
      <Row className='padding-row'>
        <Col className="d-flex">
          <div className="d-inline p-1  sub-tile"> التقيمات</div>
          <img className="mt-2  img-rate" src={rate} alt="" />
          <div className="d-inline  p-1 pt-2  cat-rate">{rateAvg}</div>
          <div className="d-inline p-1 pt-2  rate-count">( {`عدد التقييمات  ${rateQty}`} )</div>
        </Col>
      </Row>
      <RatePost />

      {
        allReview?.data && allReview.data.length > 0 ? (
          allReview.data.map( (review, index)=>{
            return( <RateItem key={index} review={review} /> )
          })
        ) : (<h5 style={{ marginTop:'15px', textAlign: 'center' }}>لا توجد تقييمات حتى الان</h5>)
      }

      {
        allReview.paginatResult?.numberOfPages >= 5 ? (
          <Pagination pageCount={allReview.paginatResult?.numberOfPages} onPress={onPress} />
        ) : null
      }

    </Container>
  )
}

export default RateContainer;