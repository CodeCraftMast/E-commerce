import React, { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import '../style/Style.css'
import UserSideBar from '../../components/User/UserSideBar'
import UserFavoriteProducts from '../../components/User/UserFavoriteProducts'


const UserFavoriteProductsPage = () => {

    const [user, setUser] = useState('');
    useEffect(()=>{
      if(localStorage.getItem("user") != null){
        setUser( JSON.parse(localStorage.getItem("user")) )
      }
    },[]);

    return (
        <Container  className='page-height'>
            <Row className='py-3'>
                <Col sm="3" xs="2" md="2">
                    <UserSideBar />
                </Col>

                <Col sm="9" xs="10" md="10">
                    {
                        user?.role === 'user' ? ( <UserFavoriteProducts /> ) : null
                    }
                </Col>
            </Row>
        </Container>
    )
}

export default UserFavoriteProductsPage;