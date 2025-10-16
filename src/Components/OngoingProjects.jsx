import React from "react";
import { motion } from "framer-motion";
import { MapPin, Home, Zap } from "lucide-react";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// --- Configuration Data: 5 Ongoing Projects ---
const ONGOING_PROJECTS = [
  {
    id: 1,
    name: "Royal Greens",
    location: "Hootagalli, Mysore",
    type: "Luxury Villa Plots",
    details: "Plots from 1500 Sq. Ft. at ₹ 95 Lakh*",
    extra: ["80%-85% loan available", "Top-rated plots in Mysore", "Gated community with amenities"],
    image:
      "https://images.unsplash.com/photo-1607109792980-a507686ae731?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
  },
  {
    id: 2,
    name: "Sapphire Meadows",
    location: "Off ORR, Bangalore North",
    type: "Premium Residential Plots",
    details: "Plots from 1200 Sq. Ft. at ₹ 1.10 Cr*",
    extra: ["Finance options up to 85%", "Prime location in Bangalore North", "Ready-to-build plots"],
    image:
      "https://images.unsplash.com/photo-1747854805840-9be7d5e360e6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
  },
  {
    id: 3,
    name: "Lotus Residency",
    location: "Kanakapura Road, South Bangalore",
    type: "2 & 3 BHK Apartments",
    details: "Apartments from ₹ 1.35 Cr*",
    extra: ["Home loans up to 80%", "Best-selling apartments in South Bangalore", "Modern amenities included"],
    image:
      "https://images.unsplash.com/photo-1587745890135-20db8c79b027?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: 4,
    name: "Palm Court Villas",
    location: "Electronic City, Bangalore",
    type: "Integrated Villa Development",
    details: "Villas from ₹ 2.25 Cr*",
    extra: ["Loan support available", "Prime Electronic City location", "Luxury duplexes with gated security"],
    image:
      "https://imgs.search.brave.com/60W21_hE5goZLj3yuocc7sxBu7uobt1-fpDbC2hdXt4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sc2Nk/bi5ibG9iLmNvcmUu/d2luZG93cy5uZXQv/cHJvcGVydHkvcmVh/bGVzdGF0ZWFkLzAx/XzA4XzIwMjVfMTBf/NDlfMDBfMTAwMDA3/NDc0OS5qcGc",
  },
  {
    id: 5,
    name: "Nandi Hills View Plots",
    location: "Nandi Hills Foothills, Near Devanahalli",
    type: "Premium Weekend Plots",
    details: "Plots from 1800 Sq. Ft. at ₹ 85 Lakh*",
    extra: ["Loan available up to 85%", "Best weekend plots near Bangalore", "Scenic views with private access"],
    image:
      "https://imgs.search.brave.com/3sYP89-zypSB9oMRqwAs0xQ18OWQdduyI0_uoq7Uq0w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzlkL2Qz/LzQ2LzlkZDM0NjRh/ZWQ3ZTM5M2E5M2Qz/MDgzZTIzMDU3NjQ4/LmpwZw",
  },
];

// --- Accent Color ---
const ACCENT_COLOR = "text-orange-500";

// --- Framer Motion Variants ---
const animationVariants = {
  left: { initial: { opacity: 0, x: -100 }, animate: { opacity: 1, x: 0 } },
  right: { initial: { opacity: 0, x: 100 }, animate: { opacity: 1, x: 0 } },
};

// --- Project Card Component ---
const ProjectCard = ({ project, direction }) => {
  const variants = animationVariants[direction];

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      variants={variants}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      }}
      className="bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ease-in-out cursor-pointer border border-gray-100/60"
    >
      {/* Image */}
      <div className="h-64 sm:h-80 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.05]"
        />
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 space-y-3">
        <div className={`text-xs font-semibold uppercase tracking-wider ${ACCENT_COLOR}`}>
          <Home size={16} className="inline mr-2 text-gray-500" />
          {project.type}
        </div>

        <h3 className="text-3xl font-extrabold text-gray-900 leading-tight">
          {project.name}
        </h3>

        <div className="flex items-center text-lg text-gray-600 font-medium pt-1">
          <MapPin size={20} className="mr-2 text-gray-400" />
          <span>{project.location}</span>
        </div>

        <p className="text-xl font-bold text-gray-800 pt-3 flex items-center">
          <Zap size={20} className={`mr-2 ${ACCENT_COLOR}`} />
          {project.details}
        </p>

        {/* Extra Points */}
        {project.extra && (
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            {project.extra.map((point, idx) => (
              <li key={idx} className="text-sm">
                {point}
              </li>
            ))}
          </ul>
        )}

        <div className="pt-4">
          <a
            href={`/contact`}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-white bg-gray-900 hover:bg-gray-700 transition duration-300"
          >
            Explore Project Details
          </a>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Component ---
const OngoingProjects = () => {
  return (
    <div style={{ paddingTop: "100px" }} className="bg-[#FBF8F0]">
      <section id="projects" className="min-h-screen py-20 md:py-20">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <span className="block text-5xl md:text-7xl font-light text-gray-900">
              Our
            </span>
            <span
              className={`block text-6xl md:text-8xl font-serif italic ${ACCENT_COLOR} -mt-3 md:-mt-6 drop-shadow-lg`}
            >
              Ongoing Projects
            </span>
          </motion.h2>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-16">
            {ONGOING_PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                direction={index % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default OngoingProjects;
