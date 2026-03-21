import React from 'react';
import "./HomePortfolio.css";

// Importing images for the portfolio
import ser1 from "../Assets/ser1.jpg";
import ser2 from "../Assets/ser2.jpg";
import ser3 from "../Assets/ser3.jpg";
import ser4 from "../Assets/ser4.jpg";
import ser5 from "../Assets/ser5.jpg";
import ser6 from "../Assets/ser6.jpg";

// HomePortfolio component function
const HomePortfolio = () => {
  return (
    <div className='portfolio'>
      {/* Portfolio heading */}
      <button id="part">Our Portfolio</button>
      <h1 id="Heading">Our Portfolio</h1>

      {/* Carousel for displaying portfolio images */}
      <div className="d-flex justify-content-center Bg"> {/* Add this div for center alignment*/}
        <div id="carouselExampleIndicators" className="carousel slide custom-carousel ">
          <div className="carousel-indicators">
            {/* Carousel indicators */}
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          {/* Carousel inner */}
          <div className="carousel-inner">
            {/* Carousel items */}
            <div className="carousel-item  active">
              <img src={ser1} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item ">
              <img src={ser2} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item ">
              <img src={ser3} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item ">
              <img src={ser4} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item ">
              <img src={ser5} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item">
              <img src={ser6} className="d-block w-100" alt="..."/>
            </div>
          </div>
          {/* Carousel control buttons */}
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default HomePortfolio;