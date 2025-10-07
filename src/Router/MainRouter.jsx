import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { motion } from "framer-motion";

import LandingPage from "../Components/LandingPage";
import Solutions from "../Components/Solutions";
import PropertySolutions from "../Components/PropertySolutions";
import OurCompany from "../Components/OurCompany";
import ContactUsForm from "../Components/ContactusForm";

// Animated Loader Component
const Loader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
    <motion.div
      className="w-16 h-16 border-4 border-t-[rgba(131,176,0,0.8)] border-gray-300 rounded-full"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
    />
  </div>
);

const MainRouter = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services" element={<Solutions />} />
        <Route path="/property" element={<PropertySolutions />} />
        <Route path="/ourcompany" element={<OurCompany />} />
        <Route path="/contactus" element={<ContactUsForm />} />
      </Routes>
    </Suspense>
  );
};

export default MainRouter;
