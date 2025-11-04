import React from "react";
import { motion } from "framer-motion";
import { Building2, Leaf, Handshake, Scale } from "lucide-react";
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
    icon: <Leaf size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Sustainable Communities",
    description:
      "We design eco-conscious layouts that blend green spaces, wide roads, and natural landscapes to promote balanced living.",
  },
  {
    icon: <Building2 size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Innovative Designs",
    description:
      "Our developments reflect contemporary design thinking while staying rooted in Mysuru’s rich architectural heritage.",
  },
  {
    icon: <Handshake size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Customer Commitment",
    description:
      "Every client becomes part of the TrueValue family — we ensure transparency, trust, and genuine support at every step.",
  },
  {
    icon: <Scale size={32} style={{ color: ACCENT_COLOR_BROWN }} />,
    title: "Ethical Practices",
    description:
      "Integrity is our foundation. We uphold fairness, clear legal processes, and honest communication in all we do.",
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
        className="py-24 md:py-36 overflow-hidden"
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
              About TrueValue Developers & Promoters
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl max-w-3xl mx-auto"
              style={{ color: ACCENT_COLOR_BROWN }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Building trust and transforming Mysuru’s landscape since 1993 — led
              by the vision of <strong>Mrs. Anitha R. R.</strong>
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
                src="https://media.istockphoto.com/id/2240575689/photo/aerial-view-of-rural-housing-in-fuentes-de-valdepero-surrounded-by-green-fields.jpg?s=2048x2048&w=is&k=20&c=u0p6tuVf6b19W10z7N2fa9ZyGkPAPlqETOO103UrW7g="
                alt="Modern real estate development in Mysuru"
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
                A Legacy of Trust & Excellence
              </h3>
              <p
                className="text-lg mb-4 leading-relaxed"
                style={{ color: SECONDARY_TEXT_COLOR }}
              >
                For over three decades, <strong>TrueValue Developers & Promoters</strong> 
                has been a trusted name in Mysuru’s real estate story. Founded by 
                <strong> Mrs. Anitha R. R.</strong> in 1993, our journey began with a 
                vision to create living spaces that blend the city’s cultural charm 
                with modern aspirations.
              </p>
              <p
                className="text-lg leading-relaxed"
                style={{ color: SECONDARY_TEXT_COLOR }}
              >
                What started as a humble initiative has evolved into a brand 
                synonymous with integrity, quality, and long-term value — helping 
                thousands of families and investors turn their dreams into reality.
              </p>
            </motion.div>
          </div>

          {/* --- Our Philosophy Section --- */}
          <motion.div
            className="max-w-4xl mx-auto text-center mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <h3
              className="text-3xl font-serif font-bold mb-6"
              style={{ color: PRIMARY_TEXT_COLOR }}
            >
              Our Philosophy
            </h3>
            <p
              className="text-lg leading-relaxed"
              style={{ color: SECONDARY_TEXT_COLOR }}
            >
              At TrueValue, owning land isn’t just an investment — it’s an
              emotional milestone. We focus on creating value-driven, sustainable
              communities that stand the test of time and foster belonging.
            </p>
          </motion.div>

          {/* --- Core Values Section --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <ValueCard key={index} {...value} index={index} />
            ))}
          </div>

          {/* --- Legacy and Future --- */}
          <motion.div
            className="max-w-5xl mx-auto text-center mt-24"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3
              className="text-3xl font-serif font-bold mb-6"
              style={{ color: PRIMARY_TEXT_COLOR }}
            >
              Our Legacy & The Road Ahead
            </h3>
            <p
              className="text-lg mb-4 leading-relaxed"
              style={{ color: SECONDARY_TEXT_COLOR }}
            >
              Over 30 years, TrueValue Developers, has transformed landscapes across 
              Mysuru — creating well-planned layouts, sustainable communities, and 
              reliable investments for generations.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: SECONDARY_TEXT_COLOR }}
            >
              Guided by Mrs. Anitha R. R.’s vision, we continue to shape Mysuru’s 
              future with developments that balance nature, design, and modern living — 
              embodying our name: <strong>TrueValue</strong>.
            </p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AboutUs;
