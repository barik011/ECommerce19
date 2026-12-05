import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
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
        <div className="tab-className text-center">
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
                                    <Link className="d-flex m-2 py-2 bg-light rounded-pill active" data-bs-toggle="pill" href="#tab-1">
                                        <span className="text-dark" style={{width: '130px'}}>All</span>
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="d-flex py-2 m-2 bg-light rounded-pill" data-bs-toggle="pill" href="#tab-2">
                                        <span className="text-dark" style={{width: '130px'}}>Women</span>
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="d-flex m-2 py-2 bg-light rounded-pill" data-bs-toggle="pill" href="#tab-3">
                                        <span className="text-dark" style={{width: '130px'}}>Men</span>
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="d-flex m-2 py-2 bg-light rounded-pill" data-bs-toggle="pill" href="#tab-4">
                                        <span className="text-dark" style={{width: '130px'}}>Child</span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
          </div>
          <div className="tab-content">
            <div id="tab-1" className="tab-pane fade show p-0 active">
              <div className="row g-4">
                <div className="col-lg-12">
                  <div className="row g-4">
                    <div className="col-md-6 col-lg-4 col-xl-3">
                      <div className="rounded position-relative fruite-item border border-secondary">
                        <div className="fruite-img">
                          <img
                            src="products/p1.jpg"
                            className="img-fluid w-100 rounded-top"
                            alt=""
                          />
                        </div>
                        <div
                          className="text-white bg-secondary px-3 py-1 rounded position-absolute"
                          style={{top: '10px', left: '10px'}}
                        >
                          Sale
                        </div>
                        <div
                          className="p-4 border border-secondary border-top-0 rounded-bottom"
                        >
                          <h4>Glass</h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit sed do eiusmod te incididunt
                          </p>
                          <div
                            className="d-flex justify-content-between flex-lg-wrap"
                          >
                            <p className="text-dark fs-5 fw-bold mb-0">
                              ₹4.99 
                            </p>
                            <Link
                              href="#"
                              className="btn border border-secondary rounded-pill px-3 text-primary"
                              ><i
                                className="fa fa-shopping-bag me-2 text-primary"
                              ></i>
                              Add to cart</Link
                            >
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3">
                      <div className="rounded position-relative fruite-item border border-secondary">
                        <div className="fruite-img">
                          <img
                            src="products/p2.jpg"
                            className="img-fluid w-100 rounded-top"
                            alt=""
                          />
                        </div>
                        <div
                          className="text-white bg-secondary px-3 py-1 rounded position-absolute"
                          style={{top: '10px', left: '10px'}}
                        >
                          Sale
                        </div>
                        <div
                          className="p-4 border border-secondary border-top-0 rounded-bottom"
                        >
                          <h4>Glass</h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit sed do eiusmod te incididunt
                          </p>
                          <div
                            className="d-flex justify-content-between flex-lg-wrap"
                          >
                            <p className="text-dark fs-5 fw-bold mb-0">
                              ₹4.99 
                            </p>
                            <Link
                              href="#"
                              className="btn border border-secondary rounded-pill px-3 text-primary"
                              ><i
                                className="fa fa-shopping-bag me-2 text-primary"
                              ></i>
                              Add to cart</Link
                            >
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3">
                      <div className="rounded position-relative fruite-item border border-secondary">
                        <div className="fruite-img">
                          <img
                            src="products/p3.jpg"
                            className="img-fluid w-100 rounded-top"
                            alt=""
                          />
                        </div>
                        <div
                          className="text-white bg-secondary px-3 py-1 rounded position-absolute"
                          style={{top: '10px', left: '10px'}}
                        >
                          Sale
                        </div>
                        <div
                          className="p-4 border border-secondary border-top-0 rounded-bottom"
                        >
                          <h4>Glass</h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit sed do eiusmod te incididunt
                          </p>
                          <div
                            className="d-flex justify-content-between flex-lg-wrap"
                          >
                            <p className="text-dark fs-5 fw-bold mb-0">
                              ₹4.99 
                            </p>
                            <Link
                              href="#"
                              className="btn border border-secondary rounded-pill px-3 text-primary"
                              ><i
                                className="fa fa-shopping-bag me-2 text-primary"
                              ></i>
                              Add to cart</Link
                            >
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4 col-xl-3">
                      <div className="rounded position-relative fruite-item border border-secondary">
                        <div className="fruite-img">
                          <img
                            src="products/p4.jpg"
                            className="img-fluid w-100 rounded-top"
                            alt=""
                          />
                        </div>
                        <div
                          className="text-white bg-secondary px-3 py-1 rounded position-absolute"
                          style={{top: '10px', left: '10px'}}
                        >
                          Sale
                        </div>
                        <div
                          className="p-4 border border-secondary border-top-0 rounded-bottom"
                        >
                          <h4>Glass</h4>
                          <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit sed do eiusmod te incididunt
                          </p>
                          <div
                            className="d-flex justify-content-between flex-lg-wrap"
                          >
                            <p className="text-dark fs-5 fw-bold mb-0">
                              ₹4.99
                            </p>
                            <Link
                              href="#"
                              className="btn border border-secondary rounded-pill px-3 text-primary"
                              ><i
                                className="fa fa-shopping-bag me-2 text-primary"
                              ></i>
                              Add to cart</Link
                            >
                          </div>
                        </div>
                      </div>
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

export default Home