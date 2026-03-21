import React from 'react';
import "./HomeFirstCard.css";

// importing icon's images
import icon1 from "../Assets/icon1.png";
import icon2 from "../Assets/icon2.png";
import icon3 from "../Assets/icon3.png";

//   HomeFirstCard funcion and use of bootstrap cards 
const HomeFirstCard = () => {
  return (
       <div className='homefirstcard'>
              {/* first card */}
            <div className="service-card">
                 <img src={icon1} className="card-img-top" alt="..."/>
                 <div className="service-card-body text-center">
                    <h5 className="service-title">Shop & Product Branding</h5>
                    <p className="service-text">In-Shop Advertising Displays. Our experts manufacture these displays from premium quality raw materials that we procure from the t...</p>
                    <button className="read-more-btn">Read More</button>
                 </div>
            </div>

              {/* second card */}
            <div className="service-card">
                 <img src={icon2} className="card-img-top" alt="..."/>
                 <div className="service-card-body text-center">
                    <h5 className="service-title">Glow Sign & Non Lite</h5>
                    <p className="service-text">we specialize in creating signboards that capture attention, both day and night. Our glowing signboards radiate with vibrant, eye...</p>
                    <button className="read-more-btn">Read More</button>
                 </div>
            </div>

                 {/* third card */}
            <div className="service-card">
                 <img src={icon3} className="card-img-top" alt="..."/>
                 <div className="service-card-body text-center">
                    <h5 className="service-title">ACP Panel & Acrylic</h5>
                    <p className="service-text">ACP, are flat panels consisting of two thin coil-coated aluminum sheets bonded to a non-aluminum core. ACPs are frequently used fo...</p>
                    <button className="read-more-btn">Read More</button>
                 </div>
            </div>
        </div>
      
  );
}

export default HomeFirstCard