import React, { useEffect, useState } from 'react';
import { Row } from 'react-bootstrap'
import UserAllOrderItem from './UserAllOrderItem'
import '../Admin/style/style.css'


const UserAllOrder = () => {

    const [user, setUser] = useState('');
    useEffect(()=>{
      if(localStorage.getItem("user") != null){
        setUser( JSON.parse(localStorage.getItem("user")) );
      }
    },[]);

    return (
        <div>
            <div className="admin-content-text pb-4">اهلا {user.name}</div>
            <Row className='justify-content-between'>
               <UserAllOrderItem />
               <UserAllOrderItem />
               <UserAllOrderItem />
            </Row>
        </div>
    )
}

export default UserAllOrder;