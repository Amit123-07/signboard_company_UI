import React from 'react';
import Carousel from '../Components/Carousel/Carousel';
import HomeFirstCard from '../Components/HomeFirstCard/HomeFirstCard';
import HomeAboutSection from '../Components/HomeAboutSection/HomeAboutSection';
import HomeExpertsSection from '../Components/HomeExpertsSection/HomeExpertsSection';
import HomeServicesSection from '../Components/HomeServicesSection/HomeServicesSection';
import HomePortfolio from '../Components/HomePortfolio/HomePortfolio';
import HomeFunFact from '../Components/HomeFunFact/HomeFunFact';
import NewsLetter from '../Components/NewsLetter/NewsLetter';
import Footer from '../Components/Footer/Footer';


const Home = () => {

  return (
    <div>
         <Carousel/>
         <HomeFirstCard/> 
         <HomeAboutSection/>
         <HomeExpertsSection/>
         <HomeServicesSection/>
         <HomePortfolio/>
         <HomeFunFact/>
         <NewsLetter/>
         <Footer/>
    </div>
  );
};

export default Home;