import React from 'react'
import "react-image-gallery/styles/css/image-gallery.css";
import ImageGallery from "react-image-gallery";
import './style/ProductDetalis.css'
import { useParams } from 'react-router-dom'
import viewProductsDetalisHook from '../../hook/products/view-products-detalis-hook';

import LeftButton from './GalleryButtons/LeftButton';
import RightButton from './GalleryButtons/RightButton';


const ProductGallery = () => {

  const { id } = useParams();
  const [item, images, category, brand] = viewProductsDetalisHook( id );
    
  return (
    <div className="product-gallary-card  d-flex  justfiy-content-center  align-items-center  pt-2">
      <ImageGallery items={images} 
        showFullscreenButton={true}
        isRTL={true}
        showPlayButton={false}
        showThumbnails={true}
        renderRightNav={RightButton}
        renderLeftNav={LeftButton}
      />
    </div>
  )
}

export default ProductGallery