import React from 'react'
import { imagePath, shortDescription, showPrice } from '../utils/helper'
import { Link } from 'react-router-dom'

const Products = ({product})=> {
    debugger;
    const {id='', name='',image= '', price= 0, information=''} = product
    console.log(product)
  return (
    <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>
                                      <div className="rounded position-relative fruite-item border border-secondary">
                                        <div className="fruite-img">
                                          <img
                                            src={`${imagePath}/${image}`}
                                            className="img-fluid w-100 rounded-top"
                                            alt=""
                                          />
                                        </div>
                                        <div
                                          className="text-white bg-secondary px-3 py-1 rounded position-absolute"
                                          style={{ top: '10px', left: '10px' }}
                                        >
                                          Sale
                                        </div>
                                        <div
                                          className="p-4 border border-secondary border-top-0 rounded-bottom"
                                        >
                                          <h4>{name}</h4>
                                          <p>
                                            {shortDescription(information)}
                                          </p>
                                          <div
                                            className="d-flex justify-content-between flex-lg-wrap"
                                          >
                                            <p className="text-dark fs-5 fw-bold mb-0">
                                              ₹{showPrice(price)}
                                            </p>
                                            <Link
                                              to="/cart"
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
  )
}

export default Products