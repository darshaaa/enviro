import React from "react";
import { motion } from "framer-motion";
import { MapPin, Home, Zap } from "lucide-react";
// Assuming these imports are correct based on your file structure
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// --- Configuration Data: 5 Ongoing Projects ---
const ONGOING_PROJECTS = [
  {
    id: 1,
    name: "JR One East", // Updated name based on image
    location: "B/w Whitefield & Hoskote, Bangalore East", // Updated location
    type: "Luxury Villas", // Updated type
    details: "4 BHK Villas from Rs.3.50 Cr*", // Updated details
    image:
      "https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: 2,
    name: "JR Queenstown", // Updated name based on image
    location: "Off ORR Mysore, by Chamundi Hills", // Updated location
    type: "Villa Plots", // Updated type
    details: "Plots from 1200 Sq. Ft. at ₹ 89 Lakh*",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
  },
  {
    id: 3,
    name: "Serene Heights",
    location: "Kanakapura Main Road, South Bangalore",
    type: "Modern Apartments & Penthouses",
    details: "2 & 3 BHK Apts from ₹ 1.25 Cr*",
    image:
      "https://images.unsplash.com/photo-1592595896551-12b371d546d5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: 4,
    name: "Palm Meadows Ext.",
    location: "Electronic City, Off Hosur Road",
    type: "Integrated Township Development",
    details: "Luxury Duplexes from ₹ 2.10 Cr*",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: 5,
    name: "Green Valley Vistas",
    location: "Nandi Hills Foothills, Near Devanahalli",
    type: "Premium Weekend Retreat Plots",
    details: "Farmhouse Plots from ₹ 75 Lakh*",
    image:
      "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
];

// --- Accent Color (Theme Consistency) ---
const ACCENT_COLOR = "text-orange-500";

// --- Framer Motion Variants for Directional Scroll ---
const animationVariants = {
  // Project coming from the LEFT (Odd IDs: 1, 3, 5, ...)
  left: {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
  },
  // Project coming from the RIGHT (Even IDs: 2, 4, ...)
  right: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
  },
};

// --- Reusable Project Card ---
const ProjectCard = ({ project, direction }) => {
  const variants = animationVariants[direction];

  return (
    <motion.div
      // Apply the chosen directional variant
      initial="initial"
      whileInView="animate"
      variants={variants}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      // Hover effect remains the same
      whileHover={{
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      }}
      className="bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ease-in-out cursor-pointer border border-gray-100/60"
    >
      {/* --- Image Section --- */}
      <div className="h-64 sm:h-80 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.05]"
        />
      </div>

      {/* --- Content Section --- */}
      <div className="p-6 md:p-8 space-y-3">
        <div
          className={`text-xs font-semibold uppercase tracking-wider ${ACCENT_COLOR}`}
        >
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

        <div className="pt-4">
          <a
            href={`#project-${project.id}`}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-white bg-gray-900 hover:bg-gray-700 transition duration-300"
          >
            Explore Project Details
          </a>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Ongoing Projects Section ---
const OngoingProjects = () => {
  return (
    <div style={{ paddingTop: "100px" }} className=" bg-[#FBF8F0]">
      {" "}
      {/* Add top padding for fixed Navbar clearance */}
      {/* Navbar is imported and should be rendered outside the section, but included here based on your provided code structure */}
      {/* If Navbar is fixed/absolute, it should wrap the entire page layout */}
      <section
        id="projects"
        className="min-h-screen py-20 md:py-20"
        style={{ backgroundColor: "#FBF8F0" }}
      >
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* --- Section Heading --- */}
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

          {/* --- Projects Grid --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-16">
            {ONGOING_PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                // Logic: If index is even (0, 2, 4), direction is 'left'. If index is odd (1, 3), direction is 'right'.
                direction={index % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </div>
        {/* Footer */}
      </section>
      <div className=" ">
        <Footer />
      </div>
    </div>
  );
};

export default OngoingProjects;
