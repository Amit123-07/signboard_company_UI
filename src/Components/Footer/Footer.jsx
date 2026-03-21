import React from 'react';
import "./Footer.css"; // Importing CSS file for styling
import logo from "../Assets/logo.png"; // Importing logo image
import { Link } from 'react-router-dom'; // Importing Link component from react-router-dom

// Importing material-ui icons
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import CopyrightIcon from '@mui/icons-material/Copyright';

// Component for Footer section
const Footer = () => {
  // Generating current year dynamically
  const year = new Date().getFullYear();

  // Google Maps location URL
  const location = "https://www.google.com/maps/place/21%C2%B013'29.8%22N+79%C2%B003'55.8%22E/@21.2249336,79.0629158,17z/data=!3m1!4b1!4m4!3m3!8m2!3d21.2249336!4d79.0654907?entry=ttu";

  return (
    <div>
      <div className='footer'>
        {/* First footer div */}
        <div className='footer-div'>
          {/* Logo */}
          <img src={logo} alt="logo" />
          {/* Introduction */}
          <p>We're always in search for talented and motivated people. Don't be shy introduce yourself!</p>
          {/* Social Media Icons */}
          <div className="footer-social-icons">
            <div className="footer-icons-container">
              <Link style={{ textDecoration: "none", color: "black" }} to="/about"><FacebookRoundedIcon sx={{ fontSize: 40 }} /></Link>
            </div>
            <div className="footer-icons-container">
              <Link style={{ textDecoration: "none", color: "black" }} to="https://www.instagram.com"><InstagramIcon sx={{ fontSize: 40 }} /></Link>
            </div>
            <div className="footer-icons-container">
              <Link style={{ textDecoration: "none", color: "black" }} to="/"><TwitterIcon sx={{ fontSize: 40 }} /></Link>
            </div>
          </div>
        </div>

        {/* Second footer div */}
        <div className='footer-div'>
          {/* Useful Links */}
          <p className='para-head'>Useful Links</p>
          <Link style={{ textDecoration: "none", color: "black" }} to="/about"><p>FAQ</p></Link>
          <Link style={{ textDecoration: "none", color: "black" }} to="/about"><p>About Us</p></Link>
          <Link style={{ textDecoration: "none", color: "black" }} to="/privacy-policy"><p>Privacy Policy</p></Link>
        </div>

        {/* Third footer div */}
        <div className='footer-div'>
          {/* Our Company */}
          <p className='para-head'>Our Company</p>
          <Link style={{ textDecoration: "none", color: "black" }} to="/"><p>Home</p></Link>
          <Link style={{ textDecoration: "none", color: "black" }} to="/about"><p>About</p></Link>
          <Link style={{ textDecoration: "none", color: "black" }} to="/services"><p>Services</p></Link>
          <Link style={{ textDecoration: "none", color: "black" }} to="/portfolio"><p>Portfolio</p></Link>
          <Link style={{ textDecoration: "none", color: "black" }} to="/contact"><p>Contact Us</p></Link>
        </div>

        {/* Fourth footer div */}
        <div className='footer-div'>
          {/* Get Contact */}
          <p className='para-head'>Get Contact</p>
          <p>Phone:<br />+91-7972156073</p>
          <p>E-mail:<br />info@knksignage.com</p>
          <p>Our Location:<br /><Link style={{ textDecoration: "none", color: "black" }} to={location}><span>Plot No. 13, Gitanjali Housing Society, behind Podder School, Bokara Godhni Nagpur, 440030</span></Link></p>
        </div>
      </div>

      {/* Footer bottom */}
      <div className='footer-bottom'>
        {/* Copyright information */}
        <p>Copyright <CopyrightIcon sx={{ fontSize: 18 }} /> {year} KNK Signage. All Rights Reserved <br />Design And Developed by Appzmine Tech Pvt Ltd</p>
      </div>
    </div>
  )
}

export default Footer;