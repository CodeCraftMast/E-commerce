import React,{useEffect, useState} from 'react'
import { Navbar, Container, FormControl, Nav, NavDropdown } from 'react-bootstrap'
import './style/NavbarLogin.css'
import login from './../../assets/account.png'
import cart from './../../assets/shopping-cart.png'
import logo from './../../assets/store.png'
import NavbarSearchHook from './../../hook/search/navbar-search-hook'
import GetAllUserCartHook from '../../hook/cart/get-all-user-cart-hook'


const NavBarLogin = () => {
  const [ productsNum ] = GetAllUserCartHook();

  const [OnChangeSearch, searchWord] = NavbarSearchHook();
  let word = '';
  if(localStorage.getItem("searchWord") != null){
    word = localStorage.getItem("searchWord");
  }

  const [user, setUser] = useState('');
  useEffect(()=>{
    if(localStorage.getItem("user") != null){
      setUser( JSON.parse(localStorage.getItem("user")) );
    }
  },[]);

  const logOut = ()=>{
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    
    setUser('')
  }


  const truncateWords = (text, count = 1) => {
  if (!text) return "";
  const words = text.trim().split(/\s+/);
  return words.length > count
      ? words.slice(0, count).join(" ")
      : text;
  };

  return (
    <Navbar className="sticky-top" bg="dark" variant="dark" expand="sm">
      <Container>
        <Navbar.Brand>
          <a href='/'>
            <img src={logo} className='logo' />
          </a>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <FormControl
            value={word}
            onChange={OnChangeSearch}
            type="search"
            placeholder="ابحث..."
            className="me-2 w-100 text-center"
            aria-label="Search"
          />
          <Nav className="me-auto">
            {
              user != "" ? (
                <NavDropdown title={truncateWords(user.name, 2)} id="basic-nav-dropdown" >
                  {
                    user.role === "admin" ? (
                      <NavDropdown.Item href="/admin/allproducts">لوحة التحكم</NavDropdown.Item>
                    ) : ( <NavDropdown.Item href="/user/profile">الصفحه الشخصية</NavDropdown.Item> )
                  }

                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logOut} href="/">تسجيل خروج</NavDropdown.Item>
                </NavDropdown>
              ) : (
                <Nav.Link   href='/login' className="nav-text d-flex mt-3 justify-content-center">
                  <img src={login} className="login-img" alt="sfvs" />
                  <p className='pp'>دخول</p>
                </Nav.Link>
              )
            }

            <Nav.Link href='/cart' className="nav-text d-flex mt-3 justify-content-center pp" >
              <img src={cart} className="login-img" alt="sfvs" />
              <p className='pp'>العربه</p>
              {
                user.role === "user" ? (
                  <span class="position-absolute top-10 start-1 translate-middle badge rounded-pill bg-danger">
                    {productsNum || 0}
                  </span>
                ): null
              }
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavBarLogin;