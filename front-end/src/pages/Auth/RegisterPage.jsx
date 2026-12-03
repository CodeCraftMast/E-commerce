import React from 'react'
import { Container,Row,Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import registerHook from '../../hook/auth/register-hook'
import { ToastContainer } from 'react-toastify'

const RegisterPage = () => {

  const [name, email, phone, password, confirmPassword, onChangeName, onChangeEmail, onChangePhone, onChangePassword, onChangeConfirmPassword, onSubmit] = registerHook()

    return (
        <Container  className='page-height'>
        <Row className="py-5 d-flex justify-content-center hieght-search">
          <Col sm="12" className="d-flex flex-column ">
            <label className="mx-auto title-login">تسجيل حساب جديد</label>
            <input
              value={name}
              onChange={onChangeName}
              placeholder="اسم المستخدم..."
              type="text"
              className="user-input mt-3 text-center mx-auto"
            />
            <input
              value={email}
              onChange={onChangeEmail}
              placeholder="الايميل..."
              type="email"
              className="user-input mt-3 text-center mx-auto"
            />
            <input
              value={phone}
              onChange={onChangePhone}
              placeholder="رقم الهاتف..."
              type="phone"
              className="user-input mt-3 text-center mx-auto"
            />
            <input
              value={password}
              onChange={onChangePassword}
              placeholder="كلمه السر..."
              type="password"
              className="user-input mt-3 text-center mx-auto"
            />
            <input
            value={confirmPassword}
              onChange={onChangeConfirmPassword}
              placeholder="تأكيد كلمة السر..."
              type="password"
              className="user-input mt-3 text-center mx-auto"
            />
            <button  onClick={onSubmit}  className="btn-login mx-auto mt-4">تسجيل الحساب</button>
            <label className="mx-auto my-4">
              لديك حساب بالفعل؟{" "}
              <Link to="/login"  className='textDecoration'>
                <span  className="text-danger cursor-on-link">
                  اضغط هنا
                </span>
              </Link>
            </label>
          </Col>
        </Row>
        <ToastContainer />
      </Container>
    )
}

export default RegisterPage;