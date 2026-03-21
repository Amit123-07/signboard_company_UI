import React from 'react';
import "./ContactMap.css"; // Importing CSS file for styling

// Component for the Contact Map Section
const ContactMap = () => {
  return (
    <div className='map'>
      {/* Map button */}
      <button className='grand-topic'>Map</button>
      <h1>Here We are on the map!</h1>
      <p>Finding us is simple with our integrated map feature. Click on "Locate Us" to view our pinned address on the map. Whether you're on mobile or desktop, our map offers clear directions for a hassle-free visit. We can't wait to welcome you to our location and provide top-notch service.</p>
      {/* Embedded Google Map */}
      <iframe src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d29753.39475988933!2d79.065491!3d21.224934!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjHCsDEzJzI5LjgiTiA3OcKwMDMnNTUuOCJF!5e0!3m2!1sen!2sus!4v1711490470509!5m2!1sen!2sus"
      title="Google Map Location"
      style={{ border: "0", width: "95%", height: "450px" }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
  );
}

export default ContactMap;