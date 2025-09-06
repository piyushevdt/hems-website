import React, { useEffect } from 'react'
import Hero from "./hero/Hero"
import OurMission from "./our-mission/OurMission"
import OurVision from './our-vision/OurVision'
import OurClients from './our-clients/OurClients'
import OurServicesCards from './our-services/OurServicesCards'

const MainPage = () => {
  useEffect(() => {
    document.title = "Hems Corporation Services India Limited  - Your Vision, Our Mission"
  }, [])

  return (
    <>
      <Hero />
      <OurClients />
      <OurMission />
      <OurVision />
      <OurServicesCards />
    </>
  )
}

export default MainPage
