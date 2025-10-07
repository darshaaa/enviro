// src/components/OurCompany.jsx
import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// Our Company Sections
const companySections = [
  {
    title: "About Us",
    description:
      "We are a trusted real estate company committed to providing premium properties, expert guidance, and reliable services to our clients.",
    image: "https://images.pexels.com/photos/3768728/pexels-photo-3768728.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Our Vision",
    description:
      "To redefine the real estate experience with transparency, excellence, and sustainable growth for investors and homeowners alike.",
    image: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Our Mission",
    description:
      "Deliver world-class real estate solutions that ensure secure investments, innovative designs, and customer satisfaction.",
    image: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Our Team",
    description:
      "A dedicated team of real estate experts, legal advisors, and financial consultants working together to serve our clients efficiently.",
    image: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    title: "Core Values",
    description:
      "Integrity, Transparency, Excellence, Customer Satisfaction, and Innovation are the foundation of everything we do.",
    image: "https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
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

const OurCompany = () => {
  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      <Navbar />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16 px-6 md:px-16 my-16"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Our <span className="text-[#8CC63F]">Company</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Learn more about who we are, our mission, vision, values, and the dedicated team behind our success.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 md:px-16 pb-16">
        {companySections.map((section, index) => (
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
                src={section.image}
                alt={section.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2 hover:text-[#8CC63F] transition-colors duration-300">
                {section.title}
              </h3>
              <p className="text-gray-600 mb-4">{section.description}</p>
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

export default OurCompany;
