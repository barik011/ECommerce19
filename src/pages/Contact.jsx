import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {
  return (
    <>
     {/* <!-- Single Page Header start --> */}
    <div
      className="container-fluid page-header py-5"
      style={{backgroundImage: "url('image/banner2.jpg')"}}
    >
      <h1 className="text-center text-white display-6">Contact</h1>
      <ol className="breadcrumb justify-content-center mb-0">
        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
        <li className="breadcrumb-item"><Link to="#">------</Link></li>
        <li className="breadcrumb-item active text-white">Contact</li>
      </ol>
    </div>
    {/* <!-- Single Page Header End -->

    <!-- Contact Start --> */}
    <div className="container-fluid contact py-5">
      <div className="container py-5">
        <div className="p-5 bg-light rounded">
          <div className="row g-4">
            <div className="col-12">
              <div className="text-center mx-auto" style={{maxWidth:'700px'}}>
                <h1 className="text-primary">Get in touch</h1>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="h-100 rounded">
                <iframe
                  className="rounded w-100"
                  style={{height: '400px'}}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.63401324312!2d77.2090216!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2b8e5a2d1e1%3A0x2b8e6e8e8e8e8e8e!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1694259649153!5m2!1sen!2sin"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
            <div className="col-lg-7">
              <form action="" className="">
                <input
                  type="text"
                  className="w-100 form-control border-0 py-3 mb-4"
                  placeholder="Your Name"
                />
                <input
                  type="email"
                  className="w-100 form-control border-0 py-3 mb-4"
                  placeholder="Enter Your Email"
                />
                <input
                  type="number"
                  className="w-100 form-control border-0 py-3 mb-4"
                  placeholder="Enter Your Phone"
                />                
                <textarea
                  className="w-100 form-control border-0 mb-4"
                  rows="5"
                  cols="10"
                  placeholder="Your Message"
                ></textarea>
                <button
                  className="w-100 btn btn-primary text-white  py-3"
                  type="submit"
                >
                  Submit
                </button>
              </form>
            </div>
            <div className="col-lg-5">
              <div className="d-flex p-4 rounded mb-4 bg-white">
                <i className="fas fa-map-marker-alt fa-2x text-primary me-4"></i>
                <div>
                  <h4>Address</h4>
                  <p className="mb-2">123 Street, New Delhi</p>
                </div>
              </div>
              <div className="d-flex p-4 rounded mb-4 bg-white">
                <i className="fas fa-envelope fa-2x text-primary me-4"></i>
                <div>
                  <h4>Mail Us</h4>
                  <p className="mb-2">Eyewear@gmail.com</p>
                </div>
              </div>
              <div className="d-flex p-4 rounded bg-white">
                <i className="fa fa-phone-alt fa-2x text-primary me-4"></i>
                <div>
                  <h4>Telephone</h4>
                  <p className="mb-2">+91 99005566</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* <!-- Contact End --> */}
    
    </>
  )
}

export default Contact