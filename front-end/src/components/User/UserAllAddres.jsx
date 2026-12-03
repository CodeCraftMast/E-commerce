import React from 'react'
import { Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import '../Admin/style/style.css'
import UserAddressCard from './UserAddressCard'
import ViewAddressesHook from '../../hook/user/view-addresses-hook'


const UserAllAddres = () => {

    const [allAddress] = ViewAddressesHook();
    
    return (
        <div>
            <div className="admin-content-text pb-4">دفتر العنوانين</div>

            <Row>
                <Col sm="10" className="">
                    {
                        allAddress ? (allAddress.data?.map((item, index) => {
                            return <UserAddressCard key={item._id} address={item} />
                        })) : <h6>لا توجد عناوين حتى الان</h6>
                    }
                </Col>
            </Row>


            <Row className="justify-content-center">
                <Col sm="5" className="d-flex justify-content-center">
                    <Link to="/user/add-address" style={{ textDecoration: "none" }}>
                        <button className="btn-add-address">اضافه عنوان جديد</button>
                    </Link>
                </Col>
            </Row>

            <ToastContainer />
        </div>
    )
}

export default UserAllAddres;