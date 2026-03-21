import React from 'react';
import "./PortfolioGrandSection.css";
import PortfolioGrandList from '../PortfolioGrandList/PortfolioGrandList';

const PortfolioGrandSection = () => {
  return (
    <div className='grand'>

      {/* first div of this section */}

      <div className='grand-first-div'>
        <button className='grand-topic'>Portfolio</button>
        <h1>Our Grand Portfolio</h1>
      </div>

      {/* this is second section of this div */}


      <PortfolioGrandList />

    </div>
  )
}

export default PortfolioGrandSection;