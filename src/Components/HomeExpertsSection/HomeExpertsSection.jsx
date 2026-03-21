import React from 'react';
import "./HomeExpertsSection.css";

// Importing material-ui icons
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined';
import CurrencyRupeeOutlinedIcon from '@mui/icons-material/CurrencyRupeeOutlined';

// HomeExpertsSection component function
const HomeExpertsSection = () => {
  return (
    <div className='experts'>
      {/* Title and description */}
      <button className="section-pill experts-pill">Signage Experts</button>
      <h1 className="experts-heading">We are a fully integrated Advertising and Signboard Design Company<br/> dedicated to providing innovative advertising solutions.</h1>

      {/* Experience cards */}
      <div className='experienceCard'>
        {/* First card */}
        <div className="expert-card">
          <div className='expert-icon'>
            <WorkspacePremiumOutlinedIcon sx={{ fontSize: 56 }}/>
          </div>
          <div className="expert-card-body text-center">
            <h5 className="expert-title">Top Quality</h5>
            <p className="expert-text">We take pride in crafting signage solutions that transcend expectations, combining superior materials with precise craftsmanship. Our commitment to excellence ensures each sign is a testament to durability, aesthetics, and impactful communication.</p>
          </div>
        </div>

        {/* Second card */}
        <div className="expert-card">
          <div className='expert-icon'>
            <QuestionAnswerOutlinedIcon sx={{ fontSize: 56 }}/>
          </div>                 
          <div className="expert-card-body text-center">
            <h5 className="expert-title">Detailed Communication</h5>
            <p className="expert-text">Ahead of every event, we prioritize a meticulous and personalized approach to understand and encapsulate every detail. Our process involves engaging extensively with our clients to comprehensively gather their specific requirements. We believe in the power of tailored solutions, ensuring that the signage we create is not only suitable but perfectly aligned with the essence of the occasion.</p>
          </div>
        </div>

        {/* Third card */}
        <div className="expert-card">
          <div className='expert-icon'>
            <CurrencyRupeeOutlinedIcon sx={{ fontSize: 56 }}/>
          </div>                 
          <div className="expert-card-body text-center">
            <h5 className="expert-title">Good Pricing</h5>
            <p className="expert-text">Ensuring competitive pricing is at the heart of our service ethos. We believe that quality signage solutions should be accessible without compromising on excellence. Our dedication to providing the best prices in the market stems from a commitment to our clients' satisfaction.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeExpertsSection;