import React from "react";
import { Route, Routes } from "react-router-dom";
import LandingPage from "../Components/LandingPage";
import Solutions from "../Components/Solutions";
import PropertySolutions from "../Components/propertySolutions";
import OurCompany from "../Components/OurCompany";
import ContactUsForm from "../Components/ContactusForm";

const MainRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services" element={<Solutions />} />
        <Route path="/property" element={<PropertySolutions />} />
        <Route path="/ourcompany" element={<OurCompany/>}/>
        <Route path='/contactus' element = {<ContactUsForm/>}/>
      </Routes>
    </div>
  );
};

export default MainRouter;
