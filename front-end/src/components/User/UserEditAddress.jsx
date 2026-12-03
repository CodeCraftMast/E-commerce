import React from 'react'
import { Row,Col } from 'react-bootstrap';
import { ToastContainer } from 'react-toastify';
import { useParams } from 'react-router-dom';
import '../Admin/style/style.css'
import EditAddressHook from '../../hook/user/edit-address-hook';


const UserEditAddress = () => {

    const { id } = useParams();
    const [alias, details, phone, city, postalCode, onChangeAlias, onChangeDetails, onChangePhone, onChangeCity, onChangePostalCode, onSubmit, addAddressArray] = EditAddressHook( id );

    return (
        <div>
            <Row className="justify-content-start ">
                <div className="admin-content-text pb-2">تعديل العنوان </div>
                <Col sm="8">
                    <input
                        value={alias}
                        onChange={onChangeAlias}
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="تسمية العنوان مثلا(المنزل - العمل)"
                    />
                    <textarea
                        value={details}
                        onChange={onChangeDetails}
                        className="input-form-area p-2 mt-3"
                        rows="4"
                        cols="50"
                        placeholder="العنوان بالتفصيل"
                    />
                    <input
                        value={city}
                        onChange={onChangeCity}
                        type="text"
                        className="input-form d-block mt-3 px-3"
                        placeholder="المدينة"
                    />
                    <input
                        value={postalCode}
                        onChange={onChangePostalCode}
                        type="number"
                        className="input-form d-block mt-3 px-3"
                        placeholder="الرمز البريدي"
                    />
                    <input
                        value={phone}
                        onChange={onChangePhone}
                        type="number"
                        className="input-form d-block mt-3 px-3"
                        placeholder="رقم الهاتف"
                    />
                </Col>
            </Row>
            <Row>
                <Col sm="8" className="d-flex justify-content-end ">
                    <button  onClick={onSubmit}  className="btn-save d-inline mt-2 ">حفظ تعديل العنوان</button>
                </Col>
            </Row>

            <ToastContainer />
        </div>
    )
}

export default UserEditAddress;