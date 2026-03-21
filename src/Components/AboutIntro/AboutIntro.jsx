import React from 'react';
import "./AboutIntro.css"; // Importing CSS file for styling

import { Link } from 'react-router-dom'; // Importing Link component from react-router-dom
import introMan from "../Assets/introMan.png"; // Importing image asset
import AnimatedHeading from '../AnimatedHeading'; // Importing AnimatedHeading component

// Component for the About Intro section
const AboutIntro = () => {
  return (
    <div className='about-section'>
          {/* Left section */}
          <div className='left-section'>
               <p className="special">Sign For Everyone</p>
               <h1>We Providing The Best</h1>
               <AnimatedHeading/> {/* Animated heading component */}
               <p id="left-para">  At KNK Signage, we are more than just a
                    signage designing company, we are the
                    architects of visual impact. With a
                    passionate team of creative minds and a
                    commitment to innovation, we craft
                    signs that transcend mere information
                    they become landmarks, storytelling
                    tools, and brand ambassadors.
                </p>
               <Link to="/contact"><button>Contact Us</button></Link> {/* Contact Us button with Link */}
          </div>

          {/* Right section */}
          <div className='right-section'>
              <div className='image-section'>
                  <img src={introMan} alt=""/>
              </div>
              {/* Customized, Creative, Eye-catching, Innovative texts */}
              <p class="p1">Customized</p>
              <p class="p2">Creative</p>
              <p class="p3">Eye-catching</p>
              <p class="p4">Innovative</p>
          </div>
    </div>
  );
}

export default AboutIntro;