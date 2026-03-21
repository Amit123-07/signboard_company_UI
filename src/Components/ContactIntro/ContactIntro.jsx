import React from 'react';
import "./ContactIntro.css"; // Importing CSS file for styling

// Importing icons from material-ui
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';

// Component for the Contact Intro section
const ContactIntro = () => {
  return (
    <div className='contact-intro'>
      {/* Heading */}
      <h1>Contact Us</h1>
      {/* Description */}
      <p>If you have any questions, inquiries, or just want to say hello, we'd love to hear from you! Our dedicated team is here to assist you with any information you need.</p>

      {/* Contact cards */}
      <div className='contact-card'>
        {/* Phone number */}
        <div className='contact-card1'>
          <CallIcon style={{ fontSize: "1.8rem" }} />
          <h5>Contact Phone Number</h5>
          <p>+91-7972156073</p>
        </div>
        {/* Email address */}
        <div className='contact-card1'>
          <EmailIcon style={{ fontSize: "1.8rem" }} />
          <h5>Our Email Address</h5>
          <p>info@knksignage.com</p>
        </div>
        {/* Location */}
        <div className='contact-card1'>
          <LocationOnIcon style={{ fontSize: "1.8rem" }} />
          <h5>Our Location</h5>
          <p>Gitanjali Housing Society, behind Poddar School, Bokara Godhni Nagpur, 440030</p>
        </div>
      </div>
    </div>
  )
}

export default ContactIntro;