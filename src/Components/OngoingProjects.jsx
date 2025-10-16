import React from "react";
import { motion } from "framer-motion";
import { MapPin, Home, Zap } from "lucide-react";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// --- Configuration Data: 5 Ongoing Projects ---
const ONGOING_PROJECTS = [
  {
    id: 1,
    name: "My Nagar Sites Mysore by SVP Developers",
    location: "My Nagar Layout, Bannur Road, Mysore",
    type: "MUDA Approved Residential Layout",
    details: "30x40 | 30x50 | 40x60 North, East, and West facing sites",
    extra: ["80%-85% loan available", "Best plot #1 in Bangalore East"],
    image: "/Img/mynagar.png",
  },
  {
    id: 2,
    name: "JJ Enclave - Bogadi Road, Mysore",
    location: "Bogadi Road, Mysore",
    type: "Flagship Residential Layout",
    details: "Premium plots in one of Mysore’s fastest-growing areas",
    extra: [
      "Home loans up to 80%",
      "Located in rapidly developing Bogadi area",
    ],
    image: "/Img/jjNagar.png",
  },
  {
    id: 3,
    name: "Vaishakh Lake View Enclave - Yelawala, Mysore",
    location: "Yelawala, Mysore",
    type: "Premium Residential Plots",
    details: "Ideal for dream homes, commercial ventures, or smart investments",
    extra: [
      "Loan available up to 85%",
      "Prime location in Yelawala, Mysore",
      "Ideal for residential or commercial investment",
    ],
    image: "/Img/Lake.png",
  },
  {
    id: 4,
    name: "Shivam Layout - Nanjangud Road, Mysore",
    location: "Nanjangud Road, Mysore",
    type: "Flagship Residential Layout",
    details: "Premium plots ideal for home or smart investment opportunities",
    extra: [
      "80% loan available",
      "Prime plots in Nanjangud Road",
      "Ideal for home or investment",
    ],
    image: "/Img/shivma.png",
  },
  {
    id: 5,
    name: "Vanasiri - Jettihundi, Mysore",
    location: "Jettihundi, Mysore",
    type: "Premium Plotted Development",
    details: "Ready-to-move premium plots with modern amenities and greenery",
    extra: [
      "Loan up to 85%",
      "Ready-to-move premium plots",
      "Modern living in a natural setting",
    ],
    image: "/Img/vana.png",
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
