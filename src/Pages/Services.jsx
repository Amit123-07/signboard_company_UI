import React from 'react'
import ServicesIntro from '../Components/ServicesIntro/ServicesIntro'
import ServiceServiceSection from '../Components/ServiceServiceSection/ServiceServiceSection'
import HomeServicesSection from '../Components/HomeServicesSection/HomeServicesSection'
import ServiceProcessSection from '../Components/ServiceProcessSection/ServiceProcessSection'
import NewsLetter from '../Components/NewsLetter/NewsLetter';
import Footer from '../Components/Footer/Footer'

const Services = () => {
  return (
    <div>
      <ServicesIntro/>
      <ServiceServiceSection/>
      <HomeServicesSection/>
      <ServiceProcessSection/>
      <NewsLetter/>
      <Footer/>
    </div>
  )
}

export default Services