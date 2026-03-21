import React, { useState } from 'react';
import "./PortfolioGrandList.css"; // Importing CSS file for styling

// Importing images
import grand1 from "../Assets/grand1.jpg";
import grand2 from "../Assets/grand2.jpg";
import grand3 from "../Assets/grand3.jpg";
import grand4 from "../Assets/grand4.jpg";
import grand5 from "../Assets/grand5.jpg";
import grand6 from "../Assets/grand6.jpg";
import grand7 from "../Assets/grand7.jpg";
import grand8 from "../Assets/grand8.jpg";
import grand9 from "../Assets/grand9.jpg";

const PortfolioGrandList = () => {
  // State variable to keep track of selected sign category
  const [selectedSign, setSelectedSign] = useState('All');

  // Data structure containing images for different sign categories
  const SignImages = {
    All: [grand1, grand2, grand3, grand4, grand5, grand6, grand7, grand8, grand9],
    Outdoor: [grand1, grand2, grand3],
    Persuasive: [grand4, grand5],
    Information: [grand6, grand2],
    Vehicle: [grand7, grand8, grand9]
  };

  // Function to handle sign category button clicks
  const handleSignButtonClick = (signCategory) => {
    setSelectedSign(signCategory);
  };

  return (
    <div className='List'> {/* Container for the list */}
      <div className='list-button'> {/* Container for sign category buttons */}
        {/* Buttons for different sign categories */}
        <button onClick={() => handleSignButtonClick('All')}>All</button>
        <button onClick={() => handleSignButtonClick('Outdoor')}>Outdoor</button>
        <button onClick={() => handleSignButtonClick('Persuasive')}>Persuasive</button>
        <button onClick={() => handleSignButtonClick('Information')}>Information</button>
        <button onClick={() => handleSignButtonClick('Vehicle')}>Vehicle</button>
      </div>

      {/* Container for displaying sign images */}
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', marginTop: '20px', marginLeft: '3rem' }}>
        {/* Mapping through images based on the selected sign category */}
        {SignImages[selectedSign].map((img, index) => (
          <img key={index} src={img} alt="portfolio" style={{ width: '340px', height: '250px', margin: '10px' }} /> 
        ))}
      </div>
    </div>
  );
}

export default PortfolioGrandList; // Exporting the PortfolioGrandList component