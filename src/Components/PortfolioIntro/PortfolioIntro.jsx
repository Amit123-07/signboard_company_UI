import React from 'react';
import "./PortfolioIntro.css"; // Importing CSS file for styling
import { Link } from 'react-router-dom'; // Importing Link from react-router-dom for navigation

const PortfolioIntro = () => {
  return (
    <div className='intro'> {/* Portfolio introduction container */}
           <div className='ser-first-div'> {/* Container for intro content */}
            <p className='first-div-para'>Portfolio</p> {/* Portfolio title */}
            <h1>Crafting Signage Excellence One Design at a Time</h1> {/* Main title */}
            <p className='first-div-para1 portfolio-para'> {/* Description */}
              Step into a world of visual storytelling and innovation as you explore our portfolio.
              Each project is a testament to our passion for design, our commitment to quality,
              and our dedication to turning ideas into captivating signage solutions.
              From striking storefront displays that leave a lasting impression to eye-catching
              wayfinding systems that guide seamlessly.
            </p>
            <Link to="/contact"><button>Contact Us{">>"}</button></Link> {/* Contact button */}
        </div>
    </div>
  )
}

export default PortfolioIntro; // Exporting the PortfolioIntro component