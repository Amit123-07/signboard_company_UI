import React from 'react';
import "./FAQ.css"; // Importing CSS file for styling
import ParaHead from '../ParaHead/ParaHead'; // Importing custom Paragraph Header component
import askMan from "../Assets/askMan.jpg"; // Importing image asset for illustration
import FaqQuestion from '../FaqQuestion/FaqQuestion'; // Importing FAQ Question component

// Component for the FAQ Section
const FAQ = () => {
  return (
    <div className='faq'>
      {/* Section for FAQ introduction */}
      <div className='faq1'>
        {/* Paragraph Header for FAQ */}
        <ParaHead para="FAQ" head="Frequently Asked Questions"/>
        {/* Paragraph providing an introduction to FAQs */}
        <p className='choose-para'>
          We understand that you may have questions about our products,
          services, or policies. To provide you with quick answers and
          assistance, we've compiled a list of frequently asked questions.
          Browse through the questions below to find valuable information.
          If you can't find the answer you're looking for, please don't
          hesitate to contact us directly. We're here to help make your 
          experience as smooth as possible.
        </p>
      </div>

      {/* Section containing image and FAQ questions */}
      <div className='faq2'>
        {/* Left section with illustration */}
        <div className='faq-left'>
          <img src={askMan} alt=""/>
        </div>
        {/* Right section with FAQ questions */}
        <div className='faq-right'>
          {/* FAQ Question component */}
          <FaqQuestion/>
        </div>
      </div>
    </div>
  )
}

export default FAQ;