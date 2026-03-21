import React from 'react';
import "./AboutVision.css"; // Importing CSS file for styling
import vision from "../Assets/vision.png"; // Importing image asset
import ParaHead from '../ParaHead/ParaHead'; // Importing ParaHead component for paragraph heading

// Importing icons from Material-UI
import Groups2Icon from '@mui/icons-material/Groups2';
import FitnessCenterSharpIcon from '@mui/icons-material/FitnessCenterSharp';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

// Component for the About Vision section
const AboutVision = () => {
  return (
    <div className='visionPro'>
      {/* Heading for Vision section */}
      <ParaHead para="Vision" head="Our Vision"/>

      <div className='vision'> 
        {/* Left vision section */}
        <div className='vision-left'>         
          <img src={vision} alt=""/>
        </div>

        {/* Right vision section */}
        <div className='vision-right'>
          {/* People Vision */}
          <div className='people visionCard'>
            <Groups2Icon  style={{fontSize: "3.5rem", color:"rgb(23, 129, 153)"}}/>
            <p className='choose-para'>
              At KnkSignage, our vision is to redefine the art 
              of visual communication through innovative and impactful 
              signage solutions. We aspire to be at the forefront of the
              signage industry, continuously pushing the boundaries of
              design and technology.
            </p>
          </div>

          {/* Aim Vision */}
          <div className='aim visionCard'>
            <FitnessCenterSharpIcon style={{fontSize: "3.5rem", color:"rgb(23, 129, 153)"}}/>
            <p className='choose-para'>
              Our aim is to create lasting impressions,
              transforming ordinary spaces into captivating 
              experiences. We envision our work not just as
              signage but as a medium that brings stories to 
              life, enhancing the environments it graces.
            </p>
          </div>

          {/* Reward Vision */}
          <div className='reward visionCard'>
            <EmojiEventsIcon style={{fontSize: "3.5rem", color:"rgb(23, 129, 153)"}}/>
            <p className='choose-para'>
              Our ultimate goal is to become the go-to destination 
              for exceptional signage craftsmanship and creativity,
              setting new standards and inspiring the industry with
              our dedication to precision and artistry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutVision;