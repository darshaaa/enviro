import React from "react";
import { motion } from "framer-motion";
import { Target, Users, Zap, Award } from "lucide-react";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// --- Define Colors for Consistency ---
const BACKGROUND_COLOR_GOLD = "#FBF8F0";
const PRIMARY_TEXT_COLOR = "#333333";
const ACCENT_COLOR_BROWN = "#7D5A4C";
const SECONDARY_TEXT_COLOR = "#666666";
const HIGHLIGHT_COLOR_LIGHT = "#E0CCB8";

// --- Data for Core Values ---
const coreValues = [
  {
    icon: <Target size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Our Mission",
    description:
      "To craft unparalleled digital experiences that are innovative, reliable, and tailored to the unique vision of each client.",
  },
  {
    icon: <Zap size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Innovation",
    description:
      "We constantly explore emerging technologies to deliver cutting-edge solutions that drive growth and set new industry standards.",
  },
  {
    icon: <Users size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Collaboration",
    description:
      "We believe the best results come from true partnership, working closely with our clients at every stage of the process.",
  },
  {
    icon: <Award size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Excellence",
    description:
      "From concept to completion, we are committed to the highest standards of quality, ensuring a flawless and impactful final product.",
  },
];

// --- Reusable Value Card Component ---
const ValueCard = ({ icon, title, description, index }) => (
  <motion.div
    className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
    style={{ borderBottom: `4px solid ${HIGHLIGHT_COLOR_LIGHT}` }}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true, amount: 0.5 }}
  >
    <div
      className="inline-block mb-4 p-3 rounded-full"
      style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}
    >
      {icon}
    </div>
    <h3
      className="text-xl font-bold font-serif mb-2"
      style={{ color: PRIMARY_TEXT_COLOR }}
    >
      {title}
    </h3>
    <p className="text-base" style={{ color: SECONDARY_TEXT_COLOR }}>
      {description}
    </p>
  </motion.div>
);

// --- Main About Us Section Component ---
const AboutUs = () => {
  return (
    <>
      <Navbar />
      <section
        style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}
        className="py-24 md:py-32 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* --- Section Header --- */}
          <div className="text-center mb-16 md:mb-20">
            <motion.h2
              className="text-4xl md:text-5xl font-serif font-bold mb-4"
              style={{ color: PRIMARY_TEXT_COLOR }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              About Our Journey
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl max-w-3xl mx-auto"
              style={{ color: ACCENT_COLOR_BROWN }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We are a team of passionate creators, thinkers, and innovators
              dedicated to building a better future through design and
              technology.
            </motion.p>
          </div>

          {/* --- Main Content: Image & Story --- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
            {/* Image Column */}
            <motion.div
              className="w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop"
                alt="Our team collaborating in a modern office"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Text Column */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3
                className="text-3xl font-serif font-bold mb-6"
                style={{ color: PRIMARY_TEXT_COLOR }}
              >
                From a Bold Idea to a Thriving Reality
              </h3>
              <p
                className="text-lg mb-4 leading-relaxed"
                style={{ color: SECONDARY_TEXT_COLOR }}
              >
                Founded in 2010, our company was born from a shared belief that
                technology could be more human-centric and design more
                intuitive. We started in a small garage with a big vision — to
                bridge the gap between complex challenges and elegant,
                user-friendly solutions.
              </p>
              <p
                className="text-lg leading-relaxed"
                style={{ color: SECONDARY_TEXT_COLOR }}
              >
                Today, we have grown into a diverse team of experts who have
                successfully launched hundreds of projects — but our core
                principles of creativity and client-focused service remain
                unchanged.
              </p>
            </motion.div>
          </div>

          {/* --- Core Values Section --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <ValueCard key={index} {...value} index={index} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AboutUs;
