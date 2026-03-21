import React from 'react'
import AboutIntro from '../Components/AboutIntro/AboutIntro'
import AboutaboutSection from '../Components/AboutaboutSection/AboutaboutSection'
import AboutChooseSection from '../Components/AboutChooseSection/AboutChooseSection'
import AboutMission from '../Components/AboutMission/AboutMission'
import AboutVision from '../Components/AboutVision/AboutVision'
import AboutWorkSection from '../Components/AboutWorkSection/AboutWorkSection'
import FAQ from '../Components/FAQ/FAQ'
import NewsLetter from '../Components/NewsLetter/NewsLetter';
import Footer from '../Components/Footer/Footer';

const About = () => {
  return (
    <div>
         <AboutIntro/>
         <AboutaboutSection/>
         <AboutChooseSection/>
         <AboutMission/>
         <AboutVision/>
         <AboutWorkSection/>
         <FAQ/>
         <NewsLetter/>
         <Footer/>
    </div>
  )
}

export default About