import React from 'react';
import "./ServiceServiceSection.css"; // Importing CSS file for styling
import client from "../Assets/client.jpg"; // Importing client image
import { Link } from 'react-router-dom'; // Importing Link from react-router-dom for navigation

const ServiceServiceSection = () => {
  return (
    <div className='about_part'> {/* Container for service section */}

      <div className='left_part'> {/* Left part containing image */}
        {/* Client image */}
        <img src={client} alt="" />
      </div>

      <div className='righ_part'> {/* Right part containing service details */}
        <button className='service-topic'>Service</button> {/* Service topic button */}
        <h1 className='service-heading'>Our Service's</h1> {/* Service heading */}
        {/* Service description */}
        <p className='choose-para'>
          At KNK Signage we transform your ideas into
          attention-grabbing realities. Whether you're
          a business aiming to enhance your brand presence
          or an individual in need of a personalized sign,
          our skilled artisans blend cutting-edge technology
          with time-tested techniques to exceed your expectations.
          At KNK, we don't just create sign boards we create
          experiences that carry stories, messages, and purposes.
          Join us in turning concepts into captivating realities
          and discover the world where your vision finds its true
          expression.
        </p>
        {/* Contact Us button */}
        <Link to="/contact"><button className='button service-btn'>Contact Us</button></Link>
      </div>

    </div>
  )
}

export default ServiceServiceSection;
