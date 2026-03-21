import React from 'react';
import "./ServicesIntro.css"; // Importing CSS file for styling

// Importing images
import serImg1 from "../Assets/serImg1.png";
import serImg2 from "../Assets/serImg2.png";
import serImg3 from "../Assets/serImg3.png";
import serImg4 from "../Assets/serImg4.png";
import serImg5 from "../Assets/serImg5.png";

const ServicesIntro = () => {
  return (
    <div className='serviceIntro'> {/* Services introduction container */}
        <div className='ser-first-div'>
            <p className='first-div-para'>Services</p> {/* Services title */}
            <h1>Guiding Your Way With Precision</h1> {/* Main title */}
            <p className='choose-para first-div-para1'> {/* Description */}
                Every sign board we create carries a story, a message, and a purpose.
                From vibrant storefront signs that beckon customers to sleek directional
                signs that ensure seamless navigation, our expertise covers a wide spectrum
                of signage solutions.
            </p>
        </div>

        <div className="image-Grid"> {/* Grid for displaying images */}
            <div className="row1"> {/* First row of images */}
               <img src={serImg3} alt="Service banner design"/> {/* Image 3 */}
                <img src={serImg4} alt="Outdoor sign board"/> {/* Image 4 */}
                <img src={serImg5} alt="LED display signage"/> {/* Image 5 */}
            </div>
            <div className="row1"> {/* Second row of images */}
                <img src={serImg1} alt="signboard installation"/> {/* Image 1 */}
                <img src={serImg2} alt="advertising signage design"/> {/* Image 2 */}
            </div>
         </div>

    </div>
  )
}

export default ServicesIntro; // Exporting the ServicesIntro component