import React, { useEffect } from 'react'
import Gallery from "./Gallery";
import HeroSection from "./HeroSection";
import CertificateCard from "./Certificate";
import OurPresence from "./OurPresence";
import Download from './Download';

const PortfolioIndex = () => {
  useEffect(() => {
    document.title = "Hems Corporation Services India Limited | Our Work"
  }, [])
  return (
    <>
      <HeroSection />
      <Gallery />
      <CertificateCard />
      <OurPresence />
      <Download/>
    </>
  );
};

export default PortfolioIndex;
