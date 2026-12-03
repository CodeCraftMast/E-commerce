import React, {useEffect} from 'react';
//import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux'
import { getAllCategoryPage } from '../../redux/actions/categoryAction'

const allCategoryHook = (limit) => {

  const dispatch = useDispatch();

  //when first load
  useEffect( ()=>{
    const get = async ()=>{
      await dispatch(getAllCategoryPage(1, limit));
    }
    
    get();
  }, []);

  //to get state from redux
  const category = useSelector(state => state.allCategory.category);
  const loading = useSelector(state => state.allCategory.loading);
  console.log(category);

  // to get page count
  let pageCount = 0;
  try{
    if(category.paginatResult){
      pageCount = category.paginatResult.numberOfPages;
    }
  }catch(e){}


  const getPage = (page)=>{
    dispatch(getAllCategoryPage(page, limit));
    console.log(page);
  }

  return [category, loading, pageCount, getPage];
}

export default allCategoryHook;