// src/components/PropertySolutions.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

const ACCENT = "#8CC63F";
const DARK = "#1B2A41";

const propertySolutions = [
  {
    title: "MUDA Approved Sites",
    description:
      "Legally verified MUDA approved plots with clear titles for worry-free investments.",
    image:
      "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
  },
  {
    title: "DTCP Approved Layouts",
    description:
      "Government approved DTCP properties ensuring your investment is 100% secure.",
    image:
      "https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
  },
  {
    title: "Apartments",
    description:
      "Premium apartments in prime locations, perfect for families and professionals.",
    image:
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
  },
  {
    title: "Villas",
    description:
      "Luxury villas with modern amenities and peaceful surroundings.",
    image:
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
  },
  {
    title: "Commercial Properties",
    description:
      "Shops, offices, and showrooms at high-demand business hubs.",
    image:
      "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
  },
  {
    title: "Farm Lands",
    description:
      "Affordable agricultural and farmhouse plots in serene locations.",
    image:
      "https://images.pexels.com/photos/209296/pexels-photo-209296.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
  },
];

const PropertySolutions = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className="bg-white min-h-screen overflow-hidden">
      <Navbar />

      {/* Header */}
      <section className="text-center py-30 px-6 md:px-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold mb-6"
          style={{ color: DARK }}
        >
          Discover Our{" "}
          <span className="text-[#8CC63F]">Property Solutions</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-600 text-lg max-w-3xl mx-auto"
        >
          Experience an elegant collection of modern living spaces and
          investment properties through immersive visual storytelling.
        </motion.p>
      </section>

      {/* Scroll Sections */}
      <div ref={ref} className="space-y-0">
        {propertySolutions.map((item, i) => (
          <motion.section
            key={i}
            className={`relative flex flex-col md:flex-row ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } items-center h-[80vh] overflow-hidden`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Background Image */}
            <motion.div
              className="absolute inset-0 z-0"
              style={{ y }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
            </motion.div>

            {/* Text Overlay */}
            <div
              className={`relative z-10 text-white p-8 md:p-20 max-w-xl ${
                i % 2 === 0 ? "md:text-left" : "md:text-right"
              }`}
            >
              <motion.h2
                className="text-4xl md:text-5xl font-bold mb-4"
                initial={{ x: i % 2 === 0 ? -50 : 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                {item.title}
              </motion.h2>
              <motion.p
                className="text-lg md:text-xl text-gray-200 mb-6 leading-relaxed"
                initial={{ x: i % 2 === 0 ? -30 : 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                {item.description}
              </motion.p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-[#8CC63F] rounded-full font-semibold text-white shadow-lg hover:bg-[#7ab82e] transition"
              >
                Learn More
              </motion.button>
            </div>
          </motion.section>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default PropertySolutions;
