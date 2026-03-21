import React from 'react';
import "./HomeServicesSection.css";

// Importing images for the services section
import ser1 from "../Assets/ser1.jpg";
import ser2 from "../Assets/ser2.jpg";
import ser3 from "../Assets/ser3.jpg";
import ser4 from "../Assets/ser4.jpg";
import ser5 from "../Assets/ser5.jpg";
import ser6 from "../Assets/ser6.jpg";

// HomeServicesSection component function
const HomeServicesSection = () => {
  return (
    <div className='service'>
      {/* Heading and button */}
      <button id="part1">Our Main Signage</button>
      <h1 id="heading">Get Benefit And More With Our Excellent Services</h1>
            
      {/* Card section */}
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {/* Individual service cards */}
        <div className="col">
          <div className="card  newCard h-100">
            <img src={ser1} className="img-card  newCard-top" alt="..."/>
            <div className="card  newCard-body">
              <h5 className="card  newCard-title">Card Title</h5>
              <p className="card  newCard-text">This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <h6>Read More</h6>
            </div>
          </div>
        </div>

        {/* Repeat the above structure for other service cards */}
        {/* Second card */}
        <div className="col">
          <div className="card  newCard h-100">
            <img src={ser2} className="img-card  newCard-top" alt="..."/>
            <div className="card  newCard-body">
              <h5 className="card  newCard-title">Card Title</h5>
              <p className="card  newCard-text">This is a short card.</p>
              <h6>Read More</h6>
            </div>
          </div>
        </div>

        {/* Third card */}
        <div className="col">
          <div className="card  newCard h-100">
            <img src={ser3} className="img-card  newCard-top" alt="..."/>
            <div className="card  newCard-body">
              <h5 className="card  newCard-title">Card Title</h5>
              <p className="card  newCard-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
              <h6>Read More</h6>
            </div>
          </div>
        </div>
        {/* fourth card */}
        <div className="col">
          <div className="card  newCard h-100">
            <img src={ser4} className="img-card  newCard-top" alt="..."/>
            <div className="card  newCard-body">
              <h5 className="card  newCard-title">Card Title</h5>
              <p className="card  newCard-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
              <h6>Read More</h6>
            </div>
          </div>
        </div>
        {/* fifth card */}
        <div className="col">
          <div className="card  newCard h-100">
            <img src={ser5} className="img-card  newCard-top" alt="..."/>
            <div className="card  newCard-body">
              <h5 className="card  newCard-title">Card Title</h5>
              <p className="card  newCard-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
              <h6>Read More</h6>
            </div>
          </div>
        </div>
        {/* sixth card */}
        <div className="col">
          <div className="card  newCard h-100">
            <img src={ser6} className="img-card  newCard-top" alt="..."/>
            <div className="card  newCard-body">
              <h5 className="card  newCard-title">Card Title</h5>
              <p className="card  newCard-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
              <h6>Read More</h6>
            </div>
          </div>
        </div>

        {/* Repeat the structure for other service cards */}
      </div>
    </div>
  )
}

export default HomeServicesSection;