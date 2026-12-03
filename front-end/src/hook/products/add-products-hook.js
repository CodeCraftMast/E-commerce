import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { getAllCategory } from '../../redux/actions/categoryAction';
import { getAllBrand } from '../../redux/actions/brandAction';
import { getSubcategories } from '../../redux/actions/subCategoryAction';
import { createProduct } from '../../redux/actions/productsAction';
import notify from '../../hook/useNotifaction';


const AddProductsHook = ()=>{

    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(getAllCategory());
        dispatch(getAllBrand());
    },[]);

    // get last category state from redux
    const category = useSelector(state => state.allCategory.category);

    // get last subCategory state from redux
    const subCategory = useSelector(state => state.allSubCategory.subCategory);

    // get last brand state from redux
    const brand = useSelector(state => state.allBrand.brand);

    const errorState = useSelector(state => state.allProduct.error);
    

    //values images products
    const [images, setImages] = useState([]);
    //values state
    const [prodName, setProdName] = useState('');
    const [prodDescription, setProdDescription] = useState('');
    const [priceBefore, setPriceBefore] = useState('السعر قبل الخصم');
    let [priceAftr, setPriceAftr] = useState('السعر بعد الخصم');
    const [qty, setQty] = useState('الكمية المتاحة');
    const [CatID, setCatID] = useState('');
    const [BrandID, SetBrandID] = useState('');
    const [seletedSubID, setSeletedSubID] = useState([]);
    const [showColor, setShowColor] = useState(false);
    //to store the selected all pick color in array
    const [colors, setColors] = useState([]);
    //options of subCategory
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(true);

    // when select category to store id 
    const onSelectCategory = async (e)=>{
        if(e.target.value !== 0){
            await dispatch( getSubcategories(e.target.value) );  //get list of subcategory of specific category
        }
        setCatID(e.target.value);
    }

    //select subcategory from subcategory list of specific category
    useEffect(()=>{
        if(CatID != 0){
            if(subCategory.data){
                setOptions(subCategory.data);
            }
        }
    },[CatID]);

    // when select brand to store id 
    const onSelectBrand = (e)=>{
        SetBrandID(e.target.value);
    }

    // product color (open and close CompactPicker)
    const onChangeColor = (event) => {
        setShowColor(!showColor)
    }

    //when choose new color
    const handelChangeComplete = (color) => {
        // check if color already exists or no
        if (!colors.includes(color.hex)) {
            setColors([...colors, color.hex]);
        }
        setShowColor(!showColor); // close CompactPicker
    }

    const removeColor = (colorRemoved) => {
        const newColor = colors.filter((e) => e !== colorRemoved);
        setColors(newColor);
    }


    const onSelect = (selectedList) => {
        //console.log(seletedSubID)
        setSeletedSubID(selectedList);
    }
    const onRemove = (selectedList) => {
        //console.log(seletedSubID)
        setSeletedSubID(selectedList);
    }

    // save image
    //to convert base 64 to file
    function dataURLtoFile(dataurl, filename) {
        if(images.length <= 0){
            notify('قم بإدراج صورة', 'warn');
        }
        else{
            var arr = dataurl.split(','),
            mime = arr[0].match(/:(.*?);/)[1],
            bstr = atob(arr[1]),
            n = bstr.length,
            u8arr = new Uint8Array(n);

            while (n--) {
                u8arr[n] = bstr.charCodeAt(n);
            }

            return new File([u8arr], filename, { type: mime });
        }
    }


    // to save data
    const handelSubmit = async (e)=>{
        e.preventDefault();
        if (prodName === "" || prodDescription === "" || CatID === 0  || images.length <= 0 || priceBefore <= 0){
            notify('ادخل البيانات', 'warn');
            return;
        }
        else{
            //convert base 64 image to file 
            const imgCover = dataURLtoFile(images[0], Math.random() + ".png");
            //convert array of base 64 image to file 
            const itemImages = Array.from(Array(Object.keys(images).length).keys()).map(
                (item, index) => {
                    return dataURLtoFile(images[index], Math.random() + ".png")
                }
            );

            const subcategories = seletedSubID.map(option => option._id);

            const formData = new FormData();
            formData.append("title", prodName);
            formData.append("description", prodDescription);
            formData.append("quantity", qty);
            formData.append("price", priceBefore);
            formData.append("priceAfterDiscount", (Number(priceAftr) ? priceAftr : (priceAftr = 0)));
            formData.append("colors", JSON.stringify(colors));
            formData.append("imageCover", imgCover);   // imgCover = images[0]
            formData.append("category", CatID);
            formData.append("brand", BrandID);
            formData.append("subcategories", JSON.stringify(subcategories));

            Object.keys(images).forEach((key, index) => {
            const file = dataURLtoFile(images[index], Math.random() + ".png");
            console.log(file)
            formData.append("images", file); 
        });

            setLoading(true);
            await dispatch(createProduct(formData));
            setLoading(false);
        }
    }


    useEffect(() => {
        if(loading === false){
            setProdName('');
            setProdDescription('');
            setPriceBefore("السعر قبل الخصم");
            setPriceAftr("السعر بعد الخصم");
            setQty("الكمية");
            setColors([]);
            setImages([]);
            setOptions([]);
            setSeletedSubID([]); 
            SetBrandID(''); 

            if (errorState) {
                if (errorState.data?.errors?.[0]?.msg === 'must be at least 3 chars') {
                    notify('يجب ان يكون العنوان 3 احرف او اكثر', 'error');
                } 
                else if(errorState.data?.errors?.[0]?.msg === 'Product must be belong to a category') {
                    notify('حدد التصنيف الرئيسي الذي ينتمي اليه هذا المنتج', 'error');
                } 
                else if(errorState.data?.errors?.[0]?.msg === 'Invalid ID formate') {
                    notify('اختر ماركة هذا المنتج', 'error');
                } 
                else if(errorState.data?.error?.message === 'Product validation failed: description: Too short product description'){
                    notify('يجب ان يكون الوصف 20 حرفا او اكثر', 'error');
                }
                else if(errorState.data?.error?.message === 'Product validation failed: price: Too long product price'){
                    notify('يجب الا يتجاوز السعر 100000', 'error');
                }
                else if(errorState.data?.message === 'Product must be unique'){
                    notify('هذا المنتج تمت اضافته من قبل', 'error');
                }
                else {
                    notify('حدث خطأ ما أثناء إضافة المنتج', 'error');
                }
                
            }else{
                notify("تم اضافة المنتج بنجاح", "success");
            }
        }
    }, [loading]);

    return [images, setImages, prodName, setProdName, prodDescription, setProdDescription, priceBefore, setPriceBefore, priceAftr, setPriceAftr, qty, setQty, CatID, onSelectCategory, category, options, seletedSubID, onSelect, onRemove, BrandID, onSelectBrand, brand, colors, onChangeColor, showColor, handelChangeComplete, handelSubmit, removeColor]
}

export default AddProductsHook;