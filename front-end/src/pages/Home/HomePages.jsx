import React from 'react';
import '../style/Style.css'
import Slider from '../../components/Home/Slider';
import HomeCategory from '../../components/Home/HomeCategory';
import CardProductsContainer from '../../components/Products/CardProductsContainer';
import DiscountSection from '../../components/Home/DiscountSection';
import BrandFeatured from '../../components/Brand/BrandFeatured';
import viewHomeProductsHook from '../../hook/products/view-home-products-hook';


const HomePages = () => {

  const [ moreSold, highestRated, newProd ] = viewHomeProductsHook();

  return (
    <div className='font page-height'>
        <Slider />
        <HomeCategory />
        <CardProductsContainer  products={moreSold}  title='الاكثر مبيعا'  btntitle='المزيد'  pathText='/allproducts' />

        <DiscountSection />

        <CardProductsContainer  products={highestRated}  title='الاكثر تقييما'  btntitle='المزيد'  pathText='/allproducts' />
        <CardProductsContainer  products={newProd}  title='احدث المنتجات'  btntitle='المزيد'   pathText='/allproducts' />

        <BrandFeatured  title='اشهر الماركات'  btntitle='المزيد' />
    </div>
  )
}

export default HomePages ;