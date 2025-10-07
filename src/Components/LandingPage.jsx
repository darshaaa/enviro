import React from 'react'
import Navbar from '../Router/Navbar'
import HeroSection from './HeroSection'
import WhyWunder from './WhyWunder'
import RealEstateImageTextSection from './RealEstateSolarSection'
import PropertyShowcase from './PropertyShowcase'
import ConsultationSection from './ConsultationSection'
import Footer from './Footer'


const LandingPage = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <WhyWunder/>
      <RealEstateImageTextSection/>
      <PropertyShowcase/>
      <ConsultationSection/>
      <Footer/>
    </div>
  )
}

export default LandingPage