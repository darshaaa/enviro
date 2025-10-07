// src/components/SolutionsPage.jsx
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// Solutions data
const solutions = [
  {
    title: "Residential Plots & Sites",
    description:
      "MUDA, DTCP, MCC, BMICAPA, Local Bodies, Gram Panchayats / Private Layouts & RERA approved properties in prime locations",
  },
  {
    title: "Apartments & Villas",
    description: "Luxury and affordable options across Mysore",
  },
  {
    title: "Commercial Properties",
    description: "Shops, offices, and investment spaces",
  },
  {
    title: "NRI Real Estate Services",
    description: "Special assistance for overseas investors",
  },
  {
    title: "Property Documentation & Legal Help",
    description: "Guidance for smooth property transactions",
  },
  {
    title: "Bank Loan & Financial Assistance",
    description: "Expert support for financial approvals",
  },
];

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
  }),
};

const SolutionsPage = () => {
  const { scrollYProgress } = useScroll();
  const yHeader = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const opacityHeader = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div>
      <Navbar />
      <div className="bg-[#F8F8F8] min-h-screen py-16 px-6 md:px-24">
        <motion.div
          style={{ y: yHeader, opacity: opacityHeader }}
          className="text-center mb-16 my-14"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Our <span className="text-[#8CC63F]">Solutions</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We provide end-to-end real estate services for residential,
            commercial, and NRI clients. Explore our offerings designed to
            simplify your property journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-500 cursor-pointer hover:-translate-y-2"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-3 hover:text-[#8CC63F] transition-colors duration-300">
                {solution.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {solution.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SolutionsPage;
