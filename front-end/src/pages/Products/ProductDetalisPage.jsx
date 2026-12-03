import React from 'react'
import { Container } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import '../style/Style.css'
import CategoryHeader from '../../components/category/CategoryHeader.jsx'
import CardProductsContainer from '../../components/Products/CardProductsContainer'
import ProductDetalis from '../../components/Products/ProductDetalis.jsx'
import RateContainer from '../../components/Rate/RateContainer'
import viewProductsDetalisHook from '../../hook/products/view-products-detalis-hook.js'


const ProductDetalisPage = () => {

    const { id } = useParams();
    const [ item, images, category, brand, similarProd ] = viewProductsDetalisHook( id );

    try{
        if(similarProd){
            var prod = similarProd.slice(0, 4);
        }
    }catch(e){}

    try{
        if(item){
            var average = item.ratingsAverage;
            var quantity = item.ratingsQuantity;
        }
    }catch(e){}

    return (
        <div className='page-height'>
            <CategoryHeader />
            <Container>
                <ProductDetalis />
                <RateContainer rateAvg={average} rateQty={quantity}/>
                <CardProductsContainer title="منتجات قد تعجبك"  products={prod} />
            </Container>
        </div>
    )
}

export default ProductDetalisPage