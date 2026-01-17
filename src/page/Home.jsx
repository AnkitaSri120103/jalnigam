import React, { useState, useEffect } from 'react'
import './home.css'
import Navbar from '../Component/Navbar/Navbar'
import Carousel from '../Component/Carousel/Carousel'
import ContentSection from '../Component/ContentSection/ContentSection'
import InfoCardsSection from './InfoCardsSection'
import IntroductionPage from './IntroductionPage'
import WhatsNew from './WhatsNew'
import JoinUs from './JoinUs'
import Footer from './Footer'

function Home() {
  const [currentDateTime, setCurrentDateTime] = useState('')

  return(
    <div>
        <Navbar/>
        <Carousel/>
        <ContentSection/>
        <IntroductionPage/>
        <InfoCardsSection/>
        <WhatsNew/>
        <JoinUs/>
        <Footer/>
    </div>
  )
}

export default Home