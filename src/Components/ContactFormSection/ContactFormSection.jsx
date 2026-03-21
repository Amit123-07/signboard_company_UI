import React from 'react';
import "./ContactFormSection.css"; // Importing CSS file for styling
import form from "../Assets/form.png"; // Importing image asset for the form
import logo from "../Assets/logo.png"; // Importing image asset for the logo
import TelegramIcon from '@mui/icons-material/Telegram'; // Importing Telegram icon from Material-UI

// Component for the Contact Form Section
const ContactFormSection = () => {
  return (
    <div className='formSection'>
      {/* Image section */}
      <img src={form} alt=""/> 
      <div className='form'>
        {/* Logo */}
        <img src={logo} alt="logo"/> 
        <h2>Let's Get in Touch</h2>
        {/* Form data section */}
        <div className='formData'>
          <div>
            <div>
              <p>Name</p>
              <input type="text" placeholder=''/>
            </div>
            <div>
              <p>Email</p>
              <input type="email" placeholder=''/>
            </div>
          </div>  
          <div>
            <div>
              <p>Contact Number</p>
              <input type="tel" placeholder=''/>
            </div>
            <div>
              <p>Company Name</p>
              <input type="text" placeholder=''/>
            </div>
          </div>
        </div>
        {/* Message section */}
        <div>
          <div>
            <p>Message</p>
            <textarea type="text" style={{width:"52%"}} rows={4}></textarea>
          </div>
          {/* Submit button */}
          <button type="submit">Send<TelegramIcon/></button>
        </div>
        <form></form>
      </div>
    </div>
  );
}

export default ContactFormSection;