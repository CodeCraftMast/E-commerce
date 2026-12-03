import React, { useState } from 'react'
import { Carousel } from 'react-bootstrap';
import './style/Slider.css';

import slider1 from "../../assets/slider1.png";
import slider2 from "../../assets/slider2.png";
import slider3 from "../../assets/slider33.png";
import slider4 from "../../assets/slider4.png";

const Silder = () => {
    const [index, setIndex] = useState(0)
    const handleSelect = (selectedIndex) => {
        setIndex(selectedIndex)
    }
    return (
        <Carousel  className='justify-content-center'  activeIndex={index} onSelect={handleSelect}>
            <Carousel.Item className="slider-background" interval={2000}>
                <div className="d-flex flex-row justify-content-center align-items-center">
                    <img  className="slider-img"  src={slider1}  alt="First slide" />

                    <div className="">
                        <h3 className="slider-title">عروض لا تُفوَّت اليوم</h3>
                        <p className="slider-text">وفّر أكثر مع خصومات فورية على الكثير من المنتجات</p>
                    </div>
                </div>
            </Carousel.Item>

            <Carousel.Item className="slider-background2" interval={2000}>
                <div className="d-flex flex-row justify-content-center align-items-center">
                    <img
                        style={{ height: "296px", width: "313.53px" }}
                        className=""
                        src={slider4}
                        alt="First slide"
                    />
                    <div className="">
                        <h3 className="slider-title">جدّد مشترياتك بأقل الاسعار</h3>
                        <p className="slider-text">جودة عالية وأسعار تنافسية تناسب كل احتياجاتك</p>
                    </div>
                </div>
            </Carousel.Item>

            <Carousel.Item className="slider-background3" interval={2000}>
                <div className="d-flex flex-row justify-content-center align-items-center">
                    <img
                        style={{ height: "296px", width: "373.53px" }}
                        className=""
                        src={slider2}
                        alt="First slide"
                    />
                    <div className="">
                        <h3 className="slider-title">الفرصة بين يديك الآن</h3>
                        <p className="slider-text">اختر ما يعجبك واطلبه بسهولة قبل نفاد الكمية</p>
                    </div>
                </div>
            </Carousel.Item>

            <Carousel.Item className="slider-background4" interval={2000}>
                <div className="d-flex flex-row justify-content-center align-items-center">
                    <img
                        style={{ height: "296px", width: "373.53px" }}
                        className=""
                        src={slider3}
                        alt="First slide"
                    />
                    <div className="">
                        <h3 className="slider-title">هناك خصم كبير</h3>
                        <p className="slider-text">خصم يصل ٥٠٪ عند شرائك</p>
                    </div>
                </div>
            </Carousel.Item>
        </Carousel>
    )
}

export default Silder;