import React from 'react';
import homeAbout from "../Assets/homeAbout.png"; // Importing image
import "./HomeAboutSection.css"; // Importing CSS file for styling
import { Link } from 'react-router-dom'; // Importing Link component from react-router-dom

// HomeAboutSection component function with two left and right div.
const HomeAboutSection = () => {
  return (
    <div className='about_part'>
      {/* Left part with image */}
      <div className='left_part'>
        {/* Image */}
        <img src={homeAbout} alt=""/>
      </div>

      {/* Right part with about information */}
      <div className='right_part'>
        <button className="section-pill">About us</button>
        <h1 className="about-heading">We are a dynamic team of <br/> creative people</h1>
        {/* Paragraph section */}
        <p className="about-para">
          KNK Signage, established in 2012, aims to empower the current and next generation of branding requirements. Our vision is to be the premier provider of branding solutions across PAN India. We believe in great outcomes through collaboration and prioritize client satisfaction. Our team is comprised of smart individuals dedicated to your business and satisfaction. Creativity, efficiency, and affordability are at the core of our approach. Welcome to KNK Signages.
        </p>
        {/* Link button */}
        <Link to="/about"><button className='button'>Read More</button></Link>
      </div>
    </div>
  )
}

export default HomeAboutSection;