import React from 'react'
import ContactIntro from '../Components/ContactIntro/ContactIntro'
import ContactFormSection from '../Components/ContactFormSection/ContactFormSection'
import ContactMap from '../Components/ContactMap/ContactMap'
import NewsLetter from '../Components/NewsLetter/NewsLetter'
import Footer from '../Components/Footer/Footer'


const Contact = () => {
  return (
    <div>
         <ContactIntro/>
         <ContactFormSection/>
         <ContactMap/>
         <NewsLetter/>
         <Footer/>
    </div>
  )
}

export default Contact;