import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { motion } from "framer-motion";

import LandingPage from "../Components/LandingPage";
import AboutUs from "../Components/AboutUs";
import OngoingProjects from "../Components/OngoingProjects";
import ContactUs from "../Components/ContactUs";
import OurServices from "../Components/ServiceCard";
// import PrivacyPolicy from "../Components/PrivacyPolicy";

const MainRouter = () => {
  return (
    <Suspense fallback={"Loading..."}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/About" element={<AboutUs/>}/>
        <Route path="/project" element={<OngoingProjects/>}/>
        <Route path="/services" element={<OurServices/>}/>
        <Route path="/contact" element={<ContactUs/>}/>
        {/* <Route path="/privacypolicy" element={<PrivacyPolicy/>}/> */}
      </Routes>
    </Suspense>
  );
};

export default MainRouter;
