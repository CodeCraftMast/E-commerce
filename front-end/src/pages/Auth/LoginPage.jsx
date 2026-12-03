import React from 'react'
import { Container, Row, Col, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import '../style/Style.css'
import loginHook from '../../hook/auth/login-hook'


const LoginPage = () => {

    const [email, password, loading, onChangeEmail, onChangePassword, onSubmit, isPress] = loginHook();
  
    return (
        <Container  className='page-height'>
            <Row className="py-5 d-flex justify-content-center ">
                <Col sm="12" className="d-flex flex-column ">
                    <label className="mx-auto title-login">تسجيل الدخول</label>

                    <input  value={email}  onChange={onChangeEmail}  placeholder="الايميل..."  type="text" className="user-input my-3 text-center mx-auto" />
                    <input  value={password}  onChange={onChangePassword}  placeholder="كلمه السر..."  type="password"  className="user-input text-center mx-auto" />

                    <button  onClick={onSubmit}  className="btn-login mx-auto mt-4">تسجيل الدخول</button>

                    <label className="mx-auto my-4">
                        ليس لديك حساب ؟{" "}
                        <Link to="/register"  className='textDecoration' >
                            <span  className="text-danger cursor-on-link">
                                اضغط هنا
                            </span>
                        </Link>
                    </label>

                    <label className="mx-auto my-4">
                        <Link to="/user/forget-password" style={{ textDecoration: 'none', color: 'red' }}>
                            هل نسيت كلمه المرور
                        </Link>
                    </label>
                </Col>

                {
                    isPress === true ? (
                        loading === true ? (
                            <Spinner animation="border" role="status"> </Spinner>
                        ) : null
                    ) : null
                }
            </Row>

            <ToastContainer />
        </Container>
    )
}

export default LoginPage