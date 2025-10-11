import React from "react";
import Navbar from "../Router/Navbar";
import Herosection from "./Herosection";
import ProjectOverviewSection from "./ProjectOverviewSection";
import TestimonialCarousel from "./TestimonialCarousel";
import WhyChooseUsSection from "./WhyChooseUsSection";
import AboutUsStorySection from "./AboutUsStorySection";
import LeadershipTimeline from "./LeadershipTimeline";
import Footer from "./Footer";
import ContactUs from "./ContactUs";

const LandingPage = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Herosection />
      <ProjectOverviewSection />
      <WhyChooseUsSection />
      <AboutUsStorySection />
      <LeadershipTimeline />
      <TestimonialCarousel />
      <Footer />
    </div>
  );
};

export default LandingPage;
