import React from "react";
import { motion } from "framer-motion";
import { Home, LandPlot, Handshake, DollarSign, Briefcase, DraftingCompass } from "lucide-react";
// Assuming these imports are correct based on your file structure
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// --- Configuration Data: Services Offered ---
const SERVICES_DATA = [
  {
    icon: LandPlot,
    title: "Premium Land Acquisition",
    description:
      "Strategic identification and acquisition of high-potential, clear-title land parcels for future development projects.",
    delay: 0.1,
  },
   {
    icon: Briefcase,
    title: "Real Estate Brokerage & Sales",
    description:
      "Professional assistance in buying and selling residential and commercial plots with complete transparency and trust.",
    delay: 0.2,
  },
  {
    icon: DraftingCompass,
    title: "Residential Plot Sales",
    description:
      "Offering premium residential plots in well-connected and fast-growing localities, ideal for building your dream home or securing a future investment.",
    delay: 0.2,
  },
  {
    icon: DollarSign,
    title: "Financial & Investment Advisory",
    description:
      "Expert guidance on property investment, legal clearance, and tailored financing options for prospective buyers.",
    delay: 0.1, // Reset delay for next row (on desktop)
  },
  {
    icon: Handshake,
    title: "Post-Sales Customer Support",
    description:
      "Dedicated support for property registration, handover, maintenance, and facility management services.",
    delay: 0.2,
  },
  {
    icon: Briefcase,
    title: "Commercial & Mixed-Use Projects",
    description:
      "Development of prime commercial spaces, office complexes, and mixed-use properties in key urban centers.",
    delay: 0.3,
  },
];

// --- Accent Color & Background (Theme Consistency) ---
const ACCENT_COLOR = "text-orange-500";
const BG_COLOR = "#FBF8F0";

// --- Reusable Service Card Component ---
const ServiceCard = ({ service }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: service.delay }}
    viewport={{ once: true, amount: 0.2 }}
    className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl transition-all duration-300 ease-in-out border border-gray-100/60 h-full flex flex-col"
  >
    <service.icon size={48} className={`mb-6 ${ACCENT_COLOR}`} />
    
    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
    
    <p className="text-gray-600 flex-grow">{service.description}</p>
    
    <a
      href="#contact"
      className={`mt-4 inline-flex items-center text-sm font-semibold ${ACCENT_COLOR} hover:text-orange-700 transition`}
    >
      Inquire Now &rarr;
    </a>
  </motion.div>
);

// --- Main Our Services Page ---
const OurServices = () => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_COLOR }}>
      {/* 1. Navbar */}
      <Navbar />

      <section
        id="services"
        // Generous top padding to clear the fixed navbar
        className="pt-32 pb-20 md:pt-40 md:pb-32" 
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* --- Section Header --- */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <h1
              className={`text-6xl md:text-8xl font-serif italic ${ACCENT_COLOR} drop-shadow-lg`}
            >
              <span className="text-black">Our</span> Offerings
            </h1>
            <p className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto">
              A commitment to excellence across the entire real estate lifecycle, from concept to keys.
            </p>
          </motion.header>

          {/* --- Services Grid --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
            {SERVICES_DATA.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>

          {/* --- CTA Section --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true, amount: 0.1 }}
            className="mt-24 p-10 md:p-16 bg-gray-900 rounded-3xl text-center shadow-2xl"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Partner With Us?
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">
              Whether you're looking to invest, buy, or partner on a development, our team is ready to deliver premium results.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-4 border border-transparent text-base font-bold rounded-full shadow-lg text-gray-900 bg-orange-400 hover:bg-orange-300 transition duration-300"
            >
              Contact Our Experts
            </a>
          </motion.div>
          
        </div>
      </section>

      {/* 2. Footer */}
      <Footer />
    </div>
  );
};

export default OurServices;