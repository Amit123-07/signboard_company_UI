import React from 'react';
import "./AboutaboutSection.css"; // Importing CSS file for styling
import Paragraph from '../Paragraph/Paragraph'; // Importing custom Paragraph component
import aboutIntro from "../Assets/aboutIntro.jpg"; // Importing image asset

// Importing material-ui icons
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';

const AboutaboutSection = () => {
  return (
    <div className='About-about'>

        {/* Left section */}
        <div className='about-left'>
          <div>
            {/* Image */}
            <img src={aboutIntro} alt=""/>
          </div>

          {/* Introduction */}
          <Paragraph
            Heading="Connect Us To Know Better"
            value="Establishing connections for business
              purposes is essential for networking,
              growth, and success. Building meaningful
              relationships in the business world opens
              doors to collaboration, partnerships, and
              opportunities. By connecting with
              professionals in your industry or related
              fields, you gain insights, knowledge, and
              access to resources that can elevate your
              business endeavors."
          />

          {/* Icons for connection */}
          <div className='about-left-iconDiv'>
            <h5>You Can Connect Us With Below Option</h5>
            <div className='about-icon' >
              <CallIcon />
              <EmailIcon/>
              <WhatsAppIcon/>
              <InstagramIcon/>
            </div>
          </div>
        </div>

        {/* Right section */}
        <div className='about-right '>
          <p id="about">About Us</p>
          <h1>Discover Our Journey, Embrace Our Vision</h1>

          {/* Paragraph */}
          <Paragraph
            Heading="Who We Are"
            value="KNK Signage established in the year 2012
              intends to empower the current and next
              generation of branding requirements. KNK
              Signage envisions being the premier
              provider of branding solutions across PAN
              India. We believe that great outcomes
              happen with great collaboration. Hence we
              are not about us but we are about you and
              your requirements. You need it and we get
              it done for you. We are a unit filled with
              smart people who care about
              business and strive toward
              satisfaction. After all Client satisfaction is
              our biggest success."
          />

          {/* List of services and qualities */}
          <div className='list-div'>
            {/* Services */}
            <div className='about-para'>
              <h5>Our Services</h5>
              <ul>
                <li>
                  <p>Designing and applying graphics to vehicles for branding and advertising purposes.</p>
                </li>
                <li>
                  <p>Producing a variety of signage types, including indoor signs, outdoor signs, illuminated signs, dimensional signs, and more.</p>
                </li>
                <li>
                  <p>Designing and implementing digital displays for dynamic content, announcements, promotions, and information dissemination.</p>
                </li>
              </ul>
            </div>

            {/* Qualities */}
            <div className='about-para'>
              <h5>Our Qualities</h5>
              <ul>
                <li>
                  <p>Highlighting the company's ability to create unique and eye-catching signage designs that stand out and effectively convey the client's message or brand.</p>
                </li>
                <li>
                  <p>Offering bespoke signage solutions tailored to each client's specific needs, ensuring that the signage aligns with the client's brand and objectives.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
    </div>
  );
}

export default AboutaboutSection;