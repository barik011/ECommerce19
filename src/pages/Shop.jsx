import axios from 'axios';
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';
import NoData from '../components/NoData';
import { useState } from 'react';
import { productImage, shortDescription, showPrice } from '../utils/helper';
import Loader from '../components/Loader';
import Products from '../components/Products';

const Shop = () => {
    const [category, setCategory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCat, setActiveCat] = useState('all');
    const [latestProduct, setLatestProduct] = useState([]);
    const [isContentLoad, setIsContentLoad] = useState(true);
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 0,
        total: 0,
        lastPage: 1
    })
    const [selectedPrice, setSelectedPrice] = useState(null)
    const [selectedCategory, setSelectedCategory] = useState([])
    const [selectedRating, setSelectedRating] = useState([])
    const [filter,setFilter]=useState('')
    const featchCategory = async () => {
        setLoading(true)
        try {
            const resp = await axios.get('/category');
            const respData = resp?.data
            if (respData.success) {
                setCategory(respData?.data);
            }
            else {
                toast.warning(respData.message || "Data not fetch.. Please try again");
            }

        } catch (error) {
            toast.warning(error.message || "Some Network Issue... Please try again")
        }
        finally {
            setLoading(false)
        }

    }
    const featchLatestProduct = async () => {
        try {
            const resp = await axios.get('/latestproducts');
            const respData = resp?.data
            if (respData.success) {
                setLatestProduct(respData?.data);
            }
            else {
                toast.warning(respData.message || "Data not fetch.. Please try again");
            }

        } catch (error) {
            toast.warning(error.message || "Some Network Issue... Please try again")
        }

    }

    const fetchProducts = async (page = 1) => {
        const filterData = {
            price: selectedPrice,
            categories: selectedCategory,
            rating: selectedRating
        }

        try {
            //'https://node-shop-youtube.vercel.app/v1/products?page=1'
            const prodObj = await axios.post(`products?page=${page}`, filterData);
            const productsData = prodObj.data;
            if (productsData?.success) {
                setProducts(productsData.data.docs);
                setPagination({
                    page: productsData.data.page,
                    limit: productsData.data.limit,
                    total: productsData.data.total,
                    lastPage: productsData.data.lastPage
                })
            }
        }
        catch (err) {
            toast.warning(err.message);
        }
        finally{
            setLoading(false);
            setIsContentLoad(false);
        }

    }
    const handleFilter= async ()=>{
        debugger;
        setProducts([])
        setPagination({})
        setIsContentLoad(true)
        await fetchProducts()
        setFilter(false)
    }
    const handleResetFilter= async ()=>{
        debugger;
        setProducts([])
        setPagination({})
        setSelectedCategory([])
        setSelectedPrice(null)
        setSelectedRating([])
        await fetchProducts()
        setFilter('')
    }


    useEffect(() => {
        featchCategory();
        featchLatestProduct();
    }, [])
    useEffect(() => {
        fetchProducts()
    }, [activeCat]);

    useEffect(()=>{
        if(selectedPrice!==null || selectedCategory.length || selectedRating.length){
            setFilter(true)
        }
    },[selectedPrice,selectedCategory,selectedRating])
    return (
        <>
            {/* <!-- Single Page Header start --> */}
            <div
                className="container-fluid page-header py-5"
                style={{ backgroundImage: "url('image/banner3.jpg')" }}
            >
                <h1 className="text-center text-white display-6">Shop</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item"><Link to="#">Home</Link></li>
                    <li className="breadcrumb-item"><Link to="#">------</Link></li>
                    <li className="breadcrumb-item active text-white">Shop</li>
                </ol>
            </div>
            {/* <!-- Single Page Header End --> */}

            {/* <!-- Fruits Shop Start--> */}
            <div className="container-fluid fruite py-5">
                <div className="container py-5">
                    <div className="row g-4">
                        <div className="col-lg-12">
                            <div className="row g-4">
                                <div className="col-lg-3">
                                    <div className="row g-4">
                                        <div className="col-lg-12">
                                            {filter && (<button className='btn btn-primary text-white' onClick={handleFilter}>Filter</button>)}
                                            {filter===false && (<button className='btn btn-secondary text-white' onClick={handleResetFilter}>Reset</button>)}
                                            <div className="mb-3">
                                                <h4>Categories</h4>
                                                <ul className="list-unstyled fruite-categorie">
                                                    {
                                                        category?.length > 0 ? (

                                                            category?.map((cat) => {
                                                                return (
                                                                    <li key={cat?.id}>
                                                                        <div className="d-flex gap-3 align-items-center fruite-name">
                                                                            <input type="checkbox" className="form-check-input border-primary" id="cat1" />
                                                                            <label htmlFor="cat1" className="form-check-label text-primary fw-bold" style={{ cursor: 'pointer' }}>{cat?.name}</label>
                                                                        </div>
                                                                    </li>
                                                                )
                                                            })

                                                        ) : (
                                                            <NoData />
                                                        )
                                                    }

                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="mb-3">
                                                <h4 className="mb-2">Price</h4>
                                                <div className="d-flex flex-column gap-3">
                                                    <div className="form-check">
                                                        <input 
                                                        className="form-check-input border-primary" 
                                                        type="radio" name="priceSort" id="priceAll"
                                                        onClick={()=>setSelectedPrice(null)}
                                                        checked={selectedPrice==''}
                                                        />
                                                        <label className="form-check-label text-primary fw-bold cursor-po" for="priceAll" style={{ cursor: 'pointer' }}>
                                                            ALL
                                                        </label>
                                                    </div>
                                                    <div className="form-check">
                                                        <input className="form-check-input border-primary"
                                                         type="radio" name="priceSort"  id="priceLowHigh"
                                                         onClick={()=>setSelectedPrice('ASC')}
                                                         checked={selectedPrice=='ASC'}
                                                         />
                                                        <label className="form-check-label text-primary fw-bold"
                                                         htmlFor="priceLowHigh"
                                                         style={{ cursor: 'pointer' }}                                                         
                                                         >
                                                            LOW TO HIGH
                                                        </label>
                                                    </div>
                                                    <div className="form-check">
                                                        <input 
                                                        className="form-check-input border-primary" 
                                                        type="radio" name="priceSort" id="priceHighLow"
                                                        onClick={()=>setSelectedPrice('DSC')}
                                                        checked={selectedPrice=='DSC'}
                                                        />
                                                        <label className="form-check-label text-primary fw-bold" for="priceHighLow" style={{ cursor: 'pointer' }}>
                                                            HIGH TO LOW
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="mb-3">
                                                <h4 className="mb-3">Customer Reviews</h4>
                                                <ul className="list-unstyled">
                                                    <li className="d-flex align-items-center mb-2">
                                                        <input type="checkbox" className="form-check-input border-primary me-2" id="star5" />
                                                        <label htmlFor="star5" className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
                                                            <span>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                            </span>
                                                            <span className="ms-2 text-secondary fw-bold">5.0</span>
                                                        </label>
                                                    </li>
                                                    <li className="d-flex align-items-center mb-2">
                                                        <input type="checkbox" className="form-check-input border-primary me-2" id="star4" />
                                                        <label htmlFor="star4" className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
                                                            <span>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                            </span>
                                                            <span className="ms-2 text-secondary fw-bold">4.0</span>
                                                        </label>
                                                    </li>
                                                    <li className="d-flex align-items-center mb-2">
                                                        <input type="checkbox" className="form-check-input border-primary me-2" id="star3" />
                                                        <label htmlFor="star3" className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
                                                            <span>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                            </span>
                                                            <span className="ms-2 text-secondary fw-bold">3.0</span>
                                                        </label>
                                                    </li>
                                                    <li className="d-flex align-items-center mb-2">
                                                        <input type="checkbox" className="form-check-input border-primary me-2" id="star2" />
                                                        <label htmlFor="star2" className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
                                                            <span>
                                                                <i className="fa fa-star text-primary"></i>
                                                                <i className="fa fa-star text-primary"></i>
                                                            </span>
                                                            <span className="ms-2 text-secondary fw-bold">2.0</span>
                                                        </label>
                                                    </li>
                                                    <li className="d-flex align-items-center mb-2">
                                                        <input type="checkbox" className="form-check-input border-primary me-2" id="star1" />
                                                        <label htmlFor="star1" className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
                                                            <span>
                                                                <i className="fa fa-star text-primary"></i>
                                                            </span>
                                                            <span className="ms-2 text-secondary fw-bold">1.0</span>
                                                        </label>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <h4 className="mb-3">Latest products</h4>

                                            {
                                                latestProduct?.length > 0 ? (
                                                    latestProduct?.map((ltProd) => {
                                                        return (
                                                            <div key={ltProd?.id} className="d-flex align-items-center justify-content-start">
                                                                <div className="rounded me-4" style={{ width: '100px', height: '100px' }}>
                                                                    <img src={productImage(ltProd?.image)} className="img-fluid rounded" alt="" />
                                                                </div>
                                                                <div>
                                                                    <h6 className="mb-2">{ltProd.name}</h6>

                                                                    <div className="d-flex mb-2">
                                                                        <h5 className="fw-bold me-2">{showPrice(ltProd.price)} ₹</h5>
                                                                        <h5 className="text-danger text-decoration-line-through">{showPrice(ltProd.price + 100)} ₹</h5>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )
                                                    })
                                                ) : (
                                                    <NoData />
                                                )
                                            }
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-9">
                                    <div className="row g-4 justify-content-center">
                                        {
                                            products?.length > 0 ? (
                                                products?.map((prod) => {
                                                    return (
                                                        <Products product={prod} key={prod?.id}  classNames="col-md-6 col-lg-6 col-xl-4 " />
                                                    )
                                                })
                                            ) : (
                                                <Loader />
                                            )
                                        }
                                        <div className="col-12">
                                            <div className="pagination d-flex justify-content-center mt-5">
                                                <Link to="#" className="rounded">&laquo;</Link>
                                                <Link to="#" className="active rounded">1</Link>
                                                <Link to="#" className="rounded">2</Link>
                                                <Link to="#" className="rounded">3</Link>
                                                <Link to="#" className="rounded">4</Link>
                                                <Link to="#" className="rounded">5</Link>
                                                <Link to="#" className="rounded">6</Link>
                                                <Link to="#" className="rounded">&raquo;</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Shop End--> */}

        </>
    )
}

export default Shop