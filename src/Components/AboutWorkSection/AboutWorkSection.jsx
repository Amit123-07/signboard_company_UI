import React from 'react';
import "./AboutWorkSection.css"; // Importing CSS file for styling
import ParaHead from '../ParaHead/ParaHead'; // Importing ParaHead component for paragraph heading

// Importing images
import work1 from "../Assets/work1.jpg";
import work2 from "../Assets/work2.jpg";
import work3 from "../Assets/work3.jpg";
import work4 from "../Assets/work4.jpg";
import work5 from "../Assets/work5.jpg";

// Component for the About Work Section
const AboutWorkSection = () => {
  return (
    <div className='work'>
      {/* Top section */}
      <div className='work-top'>
        {/* Heading for Work section */}
        <ParaHead para="Work" head="Our Recent Work"/>
        {/* Paragraph describing recent work */}
        <p className='choose-para'>
          In our most recent work, we proudly showcased our 
          expertise as a leading signboard designing company.
          With a keen eye for aesthetics and a passion for effective
          communication, we crafted visually stunning and highly 
          impactful signboard solutions for our valued clients.
          Our designs not only enhanced brand visibility but also
          served as beacons of information, guiding customers to
          their destinations with clarity and style.
        </p>
      </div>

      {/* Carousel container */}
      <div className='carousel-container'>
        <div className="carousel slide" id="carouselExampleAutoplaying" data-bs-ride="carousel">
          <div className="carousel-inner">
            {/* Carousel items */}
            <div className="carousel-item active">
              <img src={work1} className="d-block w-80" alt="..."/>
            </div>
            <div className="carousel-item">
              <img src={work2} className="d-block w-80" alt="..."/>
            </div>
            <div className="carousel-item">
              <img src={work3} className="d-block w-80" alt="..."/>
            </div>
            <div className="carousel-item">
              <img src={work4} className="d-block w-80" alt="..."/>
            </div>
            <div className="carousel-item">
              <img src={work5} className="d-block w-80" alt="..."/>
            </div>
          </div>
          {/* Carousel control buttons */}
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutWorkSection;