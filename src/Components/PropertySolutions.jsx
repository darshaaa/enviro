// src/components/PropertySolutions.jsx
import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// Property Solutions Data
const propertySolutions = [
  {
    title: "MUDA Approved Sites",
    description: "Legally verified MUDA approved plots with clear titles for worry-free investments.",
    image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "DTCP Approved Layouts",
    description: "Government approved DTCP properties ensuring your investment is 100% secure.",
    image: "https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Apartments",
    description: "Premium apartments in prime locations, perfect for families and professionals.",
    image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Villas",
    description: "Luxury villas with modern amenities and peaceful surroundings.",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Commercial Properties",
    description: "Shops, offices, and showrooms at high-demand business hubs.",
    image: "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Farm Lands",
    description: "Affordable agricultural and farmhouse plots in serene locations.",
    image: "https://images.pexels.com/photos/209296/pexels-photo-209296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Luxury Plots",
    description: "Premium gated community plots with high-end amenities.",
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Budget Plots",
    description: "Affordable budget-friendly plots for first-time buyers.",
    image: "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
];

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
  }),
};

const PropertySolutions = () => {
  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      <Navbar />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16 px-4 md:px-16 my-16"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Explore Our <span className="text-[#8CC63F]">Property Solutions</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Discover a wide range of verified residential, commercial, and luxury properties with trusted solutions for your investment.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 md:px-16 pb-16">
        {propertySolutions.map((solution, index) => (
          <motion.div
            key={index}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer"
          >
            {/* Image */}
            <div className="h-56 overflow-hidden rounded-t-3xl">
              <img
                src={solution.image}
                alt={solution.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2 hover:text-[#8CC63F] transition-colors duration-300">
                {solution.title}
              </h3>
              <p className="text-gray-600 mb-4">{solution.description}</p>
              <span className="inline-block bg-[#8CC63F]/20 text-[#8CC63F] font-semibold px-3 py-1 rounded-full text-sm">
                Trusted & Verified
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default PropertySolutions;
