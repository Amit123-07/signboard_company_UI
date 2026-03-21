import React from 'react'
import PortfolioIntro from '../Components/PortfolioIntro/PortfolioIntro'
import PortfolioGrandSection from '../Components/PortfolioGrandSection/PortfolioGrandSection'
import NewsLetter from '../Components/NewsLetter/NewsLetter'
import Footer from '../Components/Footer/Footer'

const Portfolio = () => {
  return (
    <div>
      <PortfolioIntro/>
      <PortfolioGrandSection/>
      <NewsLetter/>
      <Footer/>
    </div>
  )
}

export default Portfolio