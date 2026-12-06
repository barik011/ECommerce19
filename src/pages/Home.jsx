import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import NoData from '../components/NoData';
import { showPrice } from '../utils/helper';
import Products from '../components/Products';

function Home() {

  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState('all');
  const [isContentLoad, setIsContentLoad] = useState(true);
  const [products, setProducts] = useState([]);

  const fetchCategory = async () => {
    debugger;
    try {
      const res = await axios.get('/category');
      const catData = res?.data;
      if (catData?.success) {
        setCategory(catData.data)
      }
      else {
        toast.warning(catData.message || 'Could not load category');
      }
    }
    catch (e) {
      toast.error(e.response?.catData.message || error.message || 'Could not load categories');
    }
    finally {
      setLoading(false)
    }

  }
  //https://node-shop-youtube.vercel.app/v1/homeproducts?category=all
  const getProducts = async () => {
    setIsContentLoad(true)
    debugger;
    try {
      const prodObj = await axios.get(`homeproducts?category=${activeCat}`);
      const productsData = prodObj.data;
      if (productsData?.success) {
        setProducts(productsData.data);
      }
    }
    catch (err) {
      toast.warning(err.message);
    }
    finally {
      setIsContentLoad(false)
    }
  }

  useEffect(() => {
    fetchCategory();
  }, [])
  useEffect(() => {
    getProducts()
  }, [activeCat])

  if (loading) {
    return <Loader />
  }

  return (
    <>
      {/* <!-- Hero Start --> */}
      <div className="container-fluid py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row g-5 align-items-center">

            <div className="col-md-12 col-lg-12">
              <div
                id="carouselId"
                className="carousel slide"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner" role="listbox">
                  <div className="carousel-item active rounded">
                    <img
                      src="image/banner1.jpg"
                      className="img-fluid w-100 h-100 bg-secondary rounded"
                      alt="First slide"
                    />
                    <Link href="#" className="btn px-4 py-2 text-white rounded"
                    >Fruites</Link>
                  </div>
                  <div className="carousel-item rounded">
                    <img
                      src="image/banner2.jpg"
                      className="img-fluid w-100 h-100 rounded"
                      alt="Second slide"
                    />
                    <Link href="#" className="btn px-4 py-2 text-white rounded"
                    >Vesitables</Link>
                  </div>
                </div>
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselId"
                  data-bs-slide="prev"
                >
                  <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselId"
                  data-bs-slide="next"
                >
                  <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Hero End -->

    <!-- Shop Start--> */}
      <div className="container-fluid fruite py-5">
        <div className="container py-5">
          <div className="tab-class text-center">
            <div className="row g-4">
              <div className="col-lg-4 text-start">
                <h1
                  className="d-inline-block border-bottom border-4 border-primary pb-2"
                >
                  Featured Products
                </h1>
              </div>
              <div className="col-lg-8 text-end">
                <ul className="nav nav-pills d-inline-flex text-center mb-5">
                  <li className="nav-item">
                    <Link
                      className={`d-flex m-2 py-2 bg-light rounded-pill ${activeCat == 'all' ? 'active' : ''}`}
                      data-bs-toggle="pill"
                      href="#tab-1"
                      onClick={() => setActiveCat('all')}
                    >
                      <span className="text-dark" style={{ width: '130px' }}>All</span>
                    </Link>
                  </li>
                  {category.map((cat) => {
                    return (
                      <li className="nav-item" key={cat?.id}>
                        <Link
                          className={`d-flex m-2 py-2 bg-light rounded-pill ${activeCat === cat?.id ? 'active' : ''}`}
                          data-bs-toggle="pill"
                          href="#tab-1"
                          onClick={() => setActiveCat(cat?.id)}
                        >
                          <span className="text-dark" style={{ width: '130px' }}>{cat?.name}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
            <div className="tab-content">
              <div id="tab-1" className="tab-pane fade show p-0 active">
                <div className="row g-4">
                  <div className="col-lg-12">
                    <div className="row g-4">

                      {
                        products.length ?
                          <>
                            {
                              isContentLoad ?
                                <Loader />
                                :
                                products.map((prod) => {
                                  return (
                                    <Products product={prod} key={prod.id}/>
                                  )
                                })
                            }
                          </>

                          :
                          <NoData imgSrc='/image/noproduct.png' />
                      }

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

export default Home