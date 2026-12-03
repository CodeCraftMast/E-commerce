import React, { useEffect, useState } from 'react'
import { Container,Row ,Col} from 'react-bootstrap'
import { Link } from 'react-router-dom';
import './style/Category.css'
import allCategoryHook from '../../hook/category/all-category-page-hook';


const CategoryHeader = () => {
    let limit = 8;
    const [category] = allCategoryHook(limit);

    const [categories, setCategories] = useState([]);

    useEffect(()=>{
      if(category){
        setCategories(category.data);
      }
    }, [category]);

    return (
        <div className="cat-header">
      <Container>
        <Row>
          <Col className="d-flex justify-content-start py-2 flex-wrap">
            <Link  to={"/allproducts"}  style={{textDecoration: 'none'}}>
              <div className="cat-text-header ">الكل</div>
            </Link>

            {
              categories?.length > 0 ? (
                categories?.slice(0, 8).map((item, index)=>{
                  return(
                    <Link  to={`/products/category/${item._id}`}  style={{textDecoration: 'none'}}>
                      <div  key={item._id}  className="cat-text-header">{item.name}</div>
                    </Link>
                  )
                })
              ) : null
            }

            <Link  to={"/allcategory"}  style={{textDecoration: 'none'}}>
              <div className="cat-text-header">المزيد</div>
            </Link>
          </Col>
        </Row>
      </Container>
    </div>
    )
}

export default CategoryHeader;