import React from "react";
import { Routes, Route } from "react-router-dom";
import HomeIndex from "./components/home/HomeIndex";
import OurServices from "./components/our-services/OurServices";
import AboutUs from "./components/about-us/AboutUs";
import ContactUs from "./components/contact-us/ContactUs";
import OurClientsDetails from "./components/home/our-clients/OurClientsDetails";
import PortfolioIndex from "./components/portfolio/PortfolioIndex";
import AllImages from "./components/portfolio/AllImages";
import PrivacyPolicy from "./components/policy-and-conditions/PrivacyPolicy";
import TermsConditions from "./components/policy-and-conditions/TermsConditions";
import AllCertificates from "./components/portfolio/AllCertificates";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeIndex />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/our-clients" element={<OurClientsDetails />} />
        <Route path="/portfolio" element={<PortfolioIndex />} />
        <Route path="/portfolio/allimages" element={<AllImages/>}/>
        <Route path="/portfolio/allcertificates" element={<AllCertificates/>}/>
        <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
        <Route path="/terms-of-service" element={<TermsConditions/>}/>
      </Routes>
    </>
  );
};

export default App;