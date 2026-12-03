import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllCategory } from '../../redux/actions/categoryAction';
import { getAllBrand } from '../../redux/actions/brandAction';
import { getSubcategories } from '../../redux/actions/subCategoryAction';
import { editProduct, getOneProduct } from '../../redux/actions/productsAction';
import notify from '../../hook/useNotifaction';


const EditProductsHook = ( id ) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const run = async () => {
            await dispatch(getAllCategory());
            await dispatch(getAllBrand());
        }
        run();
    }, [])

    // get last category state from redux
    const category = useSelector(state => state.allCategory.category);

    // get last subCategory state from redux
    const subCategory = useSelector(state => state.allSubCategory.subCategory);

    // get last brand state from redux
    const brand = useSelector(state => state.allBrand.brand);

    const oneProd = useSelector(state => state.allProduct.oneProduct);

    const errorState = useSelector(state => state.allProduct.error);
    

    //values images products
    const [images, setImages] = useState([]);
    //values state
    const [prodName, setProdName] = useState('');
    const [prodDescription, setProdDescription] = useState('');
    const [priceBefore, setPriceBefore] = useState();
    const [priceAftr, setPriceAftr] = useState();
    const [qty, setQty] = useState();
    const [CatID, setCatID] = useState('');
    const [BrandID, SetBrandID] = useState('');
    //const [subCatID, setSubCatID] = useState([]);
    const [seletedSubID, setSeletedSubID] = useState([]);
    //to show hide color picker
    const [showColor, setShowColor] = useState(false);
    //to store the selected all pick color in array
    const [colors, setColors] = useState([]);
    //options of subCategory
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingData , setLoadingData] = useState(true);

    // when select category to store id 
    const onSelectCategory = (e)=>{

        setCatID(e.target.value);
    }

    //select subcategory from subcategory list of specific category
    useEffect(()=>{
        if(CatID != 0){

            const getCat = async ()=>{
                await dispatch( getSubcategories(CatID) );  //get list of subcategory of specific category
            }

            getCat();
        }
    },[CatID]);

    useEffect(()=>{
        if(subCategory.data){
            setOptions(subCategory.data);
        }
    }, [subCategory]);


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
        setSeletedSubID(selectedList);
    }

    const onRemove = (selectedList) => {
        setSeletedSubID(selectedList);
    }


    useEffect(()=>{
        const getProd = async()=>{
            setLoadingData(true);
            await dispatch( getOneProduct( id ) );
            setLoadingData(false);
        }

        getProd();
    }, []);

    useEffect(()=>{
        if(loadingData === false){
            setImages(oneProd.data.images);
            setProdName(oneProd.data.title);
            setProdDescription(oneProd.data.description);
            setQty(oneProd.data.quantity);
            setPriceBefore(oneProd.data.price);
            setPriceAftr(oneProd.data.priceAfterDiscount);
            setCatID(oneProd.data.category._id);
            setSeletedSubID(oneProd.data.subcategories._id);
            SetBrandID(oneProd.data.brand._id);
            setColors(oneProd.data.colors);
        }
    }, [loadingData]);


    //convert url to file (image)
    const convertURLtoFile = async (url) => {
        const response = await fetch(url, { mode: "cors" });
        const data = await response.blob();
        const ext = url.split(".").pop();
        const filename = url.split("/").pop();
        const metadata = { type: `image/${ext}` };
        return new File([data], Math.random(), metadata);
    };


    // save image
    //to convert base 64 to file
    function dataURLtoFile(dataurl, filename) {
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


    const convertImages = async () => {
        // Convert cover image
        let imgCover;
    
        if (images[0].length <= 1000) {
            // Existing image URL from backend
            imgCover = await convertURLtoFile(images[0]);
        } else {
            // New image in Base64 format
            imgCover = dataURLtoFile(
                images[0],
                Math.random() + ".png"
            );
        }
    
        // Convert all item images
        const itemImages = await Promise.all(
            images?.map(async (image, index) => {
                if (image.length <= 1000) {
                    // Existing image URL from backend
                    return await convertURLtoFile(image);
                } else {
                    // New image in Base64 format
                    return dataURLtoFile(
                        image,
                        Math.random() + ".png"
                    );
                }
            })
        );
    
        return { imgCover, itemImages };
    };


    const toFile = (img) =>{
        return img.startsWith("data:")
                    ? Promise.resolve(dataURLtoFile(img, Math.random() + ".png"))
                    : convertURLtoFile(img);
    }

    const handelSubmit = async (e) => {
        e.preventDefault();
        const imgList = Object.values(images || {}).filter(Boolean);

        if (prodName === "" || prodDescription === "" || CatID === "" || imgList.length <= 0 || priceBefore <= 0) {
            notify('ادخل البيانات', 'warn');
            return;
        }

        if (imgList.some(img => img.endsWith("/undefined"))) {
            notify('إحدى صور المنتج القديمة تالفة، احذفها وأضف صورة جديدة', 'error');
            return;
        }

        try {
            const files = await Promise.all(imgList.map(toFile));

            const formData = new FormData();
            formData.append("title", prodName);
            formData.append("description", prodDescription);
            formData.append("quantity", qty);
            formData.append("price", priceBefore);
            formData.append("priceAfterDiscount", priceAftr);
            formData.append("category", CatID);
            formData.append("brand", BrandID);
            formData.append("subcategories", JSON.stringify(seletedSubID?.map(o => o._id) || []));
            formData.append("colors", JSON.stringify(colors));

            formData.append("imageCover", files[0]);
            files.forEach(f => formData.append("images", f));

            setLoading(true);
            await dispatch(editProduct(id, formData));
            setLoading(false);
        } catch (err) {
            console.log(err);
            notify('تعذر تحميل إحدى صور المنتج', 'error');
        }
    };


    useEffect(() => {
        if(loading === false){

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
                notify("تم تعديل المنتج بنجاح", "success");
                setTimeout(() => {
                  navigate("/admin/allproducts")
                }, 2000);
            }
        }
    }, [loading]);

    return [images, setImages, prodName, setProdName, prodDescription, setProdDescription, priceBefore, setPriceBefore, priceAftr, setPriceAftr, qty, setQty, CatID, onSelectCategory, category, options, seletedSubID, onSelect, onRemove, BrandID, onSelectBrand, brand, colors, onChangeColor, showColor, removeColor, handelChangeComplete, handelSubmit]
}


export default EditProductsHook;