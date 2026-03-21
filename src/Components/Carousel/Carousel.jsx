import React from 'react';
import { Link } from 'react-router-dom'; // Importing Link component from react-router-dom
import "./Carousel.css"; // Importing CSS file for styling

// Importing image assets
import img1 from "../Assets/img1.jpg";
import img2 from "../Assets/img2.jpg";
import img3 from "../Assets/img3.jpg";

// Component for the Carousel
const Carousel = () => {
  return (
    <div>
      {/* Carousel */}
      <div id="carouselExampleCaptions" className="carousel slide">
        {/* Carousel indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        {/* Carousel inner */}
        <div className="carousel-inner">
          {/* First slide */}
          <div className="carousel-item car--ousel active">
            <img src={img1} className="d-block w-100" alt="First slide"/>
            {/* Carousel caption */}
            <div className="carousel-caption d-none d-md-block">
              <h1>Welcome To KNK Signage</h1>
              <p>Whether it's enhancing your business visibility, promoting events, or adding a touch of sophistication to your surroundings, KNK Signage is your trusted partner in delivering signboards that stand out.</p>
              {/* Buttons */}
              <div className='img_button'>
                <Link  to="/services"><button className="hero-btn hero-btn-primary">Services &#8250;</button></Link>
                <Link to="/contact"><button className="hero-btn hero-btn-secondary">&#9654; Contact Us</button></Link>
              </div>
            </div>
          </div>
          {/* Second slide */}
          <div className="carousel-item car--ousel">
            <img src={img2} className="d-block w-100" alt="Second slide"/>
            <div className="carousel-caption d-none d-md-block">
              <h1>Step into a World of Signage Innovation</h1>
              <p>Step into a world of signage innovation with KNK Signage. We're your gateway to a realm where creativity knows no bounds, and visual communication is an art form.</p>
              <div className='img_button'>
                <Link  to="/services"><button className="hero-btn hero-btn-primary">Services &#8250;</button></Link>
                <Link to="/contact"><button className="hero-btn hero-btn-secondary">&#9654; Contact Us</button></Link>
              </div>
            </div>
          </div>
          {/* Third slide */}
          <div className="carousel-item car--ousel">
            <img src={img3} className="d-block w-100" alt="Third slide"/>
            <div className="carousel-caption d-none d-md-block">
              <h1>Elevate Your Brand with Stunning Signage</h1>
              <p>Elevate your brand with our stunning solutions. We blend creativity and craftsmanship to make your business shine.</p>
              <div className='img_button'>
                <Link  to="/services"><button className="hero-btn hero-btn-primary">Services &#8250;</button></Link>
                <Link to="/contact"><button className="hero-btn hero-btn-secondary">&#9654; Contact Us</button></Link>
              </div>
            </div>
          </div>
        </div>
        {/* Carousel control buttons */}
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Carousel;