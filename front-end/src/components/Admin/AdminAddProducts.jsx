import React, {useState, useEffect} from 'react'
import { Row, Col } from 'react-bootstrap'
import Multiselect from 'multiselect-react-dropdown';
import MultiImageInput from 'react-multiple-image-input';
import { CompactPicker } from 'react-color';
import { ToastContainer } from 'react-toastify';
import './style/style.css'
import add from '../../assets/add.png'
import AddProductsHook from '../../hook/products/add-products-hook'


const AdminAddProducts = () => {

    const [
            images, 
            setImages, 
            prodName, 
            setProdName, 
            prodDescription, 
            setProdDescription, 
            priceBefore, 
            setPriceBefore, 
            priceAftr, 
            setPriceAftr, 
            qty, 
            setQty, 
            CatID,
            onSelectCategory, 
            category, 
            options, 
            seletedSubID,
            onSelect, 
            onRemove, 
            BrandID,
            onSelectBrand, 
            brand, 
            colors, 
            onChangeColor, 
            showColor, 
            handelChangeComplete, 
            handelSubmit,
            removeColor
        ] = AddProductsHook()

    return (
        <div>
            <Row className="justify-content-start ">
                <div className="admin-content-text pb-4"> اضافه منتج جديد</div>
                <Col sm="8">
                    <div className="text-form pb-2"> صور للمنتج</div>
                        <MultiImageInput
                          images={images}
                          setImages={setImages}
                          theme="light" // or "dark"
                          max={5} // limit the number of images
                          allowCrop={false}
                          them={{
                            background : '#f9f9f9',
                            outlineColor : '#979797'
                          }}
                        />
                    <input
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="اسم المنتج"
                        value={prodName}
                        onChange={ (e)=> setProdName(e.target.value) }
                    />
                    <textarea
                        className="input-form-area p-2 mt-3"
                        rows="4"
                        cols="50"
                        placeholder="وصف المنتج"
                        value={prodDescription}
                        onChange={ (e)=> setProdDescription(e.target.value) }
                    />
                    <input
                        type="number"
                        className="input-form d-block mt-3 px-3"
                        placeholder="السعر قبل الخصم"
                        value={priceBefore}
                        onChange={ (e)=> setPriceBefore(e.target.value) }
                    />
                    <input
                        type="number"
                        className="input-form d-block mt-3 px-3"
                        placeholder="السعر بعد الخصم"
                        value={priceAftr}
                        onChange={ (e)=> setPriceAftr(e.target.value) }
                    />
                    <input
                        type="number"
                        className="input-form d-block mt-3 px-3"
                        placeholder="الكمية"
                        value={qty}
                        onChange={ (e)=> setQty(e.target.value) }
                    />
                    <select
                        name="languages"
                        id="lang"
                        onChange={onSelectCategory}
                        className="select input-form-area mt-3 px-2 ">
                        <option value="0">التصنيف الرئيسي</option>
                        {
                            Array.isArray(category.data) ? (
                                category?.data?.map((item)=>{
                                    return  <option  key={item._id}  value={item._id}>{item.name}</option>
                                })
                            ) : null
                        }
                    </select>

                    <Multiselect
                        className="mt-2 text-end"
                        placeholder="التصنيف الفرعي"
                        options={options}
                        selectedValues={seletedSubID}
                        onSelect={onSelect}
                        onRemove={onRemove}
                        displayValue="name"
                    />
                    <select
                        name="brand"
                        value={BrandID}
                        onChange={onSelectBrand}
                        className="select input-form-area mt-3 px-2 ">
                        <option value="val">الماركة</option>
                        {
                            brand.data ? (
                                brand.data.map((item)=>{
                                    return  <option  key={item._id}  value={item._id}>{item.name}</option>
                                })
                            ) : null
                        }
                    </select>
                    <div className="text-form mt-3 "> الالوان المتاحه للمنتج</div>
                    <div className="mt-1 d-flex">
                        {
                            colors.length >= 1  ? (
                                colors.map( (item, index)=>{
                                    return  <div className="color ms-2 border  mt-1"  onClick={() => removeColor(item)}  key={index} style={{ backgroundColor: item }}></div>
                                })
                            ) : null
                        }

                        <img onClick={()=> onChangeColor( !showColor )} src={add} alt="" width="30px" height="35px" style={{ cursor: "pointer" , marginRight: '4px'}} />
                        
                        {
                            showColor === true ? <CompactPicker  onChangeComplete={handelChangeComplete}/> : null
                        }
                    </div>
                </Col>
            </Row>
            <Row>
                <Col sm="8" className="d-flex justify-content-end ">
                    <button className="btn-save d-inline mt-2"  onClick={handelSubmit}>حفظ التعديلات</button>
                </Col>
            </Row>
            <ToastContainer/>
        </div>
    )
}

export default AdminAddProducts;