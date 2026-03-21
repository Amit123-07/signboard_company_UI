import React from 'react';
import "./NewsLetter.css"; // Importing CSS file for styling

const NewsLetter = () => {
  return (
    <div className="newsletter"> {/* Newsletter container */}
     <p>GET STARTED INSTANTLY!</p> {/* Subtitle */}
    <h1>Get the only new update from this <br/>news letter</h1> {/* Main title */}
    <div className='input'> {/* Container for email input and subscribe button */}
        <input type="email" placeholder="Enter your email"/> {/* Email input field */}
        <button>Subscribe!</button> {/* Subscribe button */}
    </div>
</div>
  )
}

export default NewsLetter; // Exporting the NewsLetter component