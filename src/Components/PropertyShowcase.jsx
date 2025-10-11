import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// --- PROJECT DATA ---
const projects = [
  {
    title: "Trussardi Residences",
    image:
      "https://images.pexels.com/photos/209296/pexels-photo-209296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    tags: ["Luxury", "For families", "For living", "For resale"],
    handover: "Handover Q4 2025",
  },
  {
    title: "Palm Jebel Ali Frond C",
    image:
      "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    tags: ["Luxury", "By the Sea", "For living", "For resale"],
    handover: "Ready to Move",
  },
  {
    title: "Bay Grove Residences",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    tags: ["Luxury", "By the Sea", "For living", "For resale"],
    handover: "Handover Q2 2026",
  },
  {
    title: "Mira Villas by Bentley Home",
    image:
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    tags: ["Luxury", "For families", "For living", "For resale"],
    handover: "Handover Q1 2026",
  },
];

// --- ANIMATION VARIANTS ---
const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
  }),
};

const PropertyShowcase = () => {
  const { scrollYProgress } = useScroll();
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div className="bg-[#F4F5EB] min-h-screen py-16 px-4 sm:px-8 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* 🌟 Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center text-6xl sm:text-7xl font-extrabold mb-20 tracking-tight bg-gray-700 bg-clip-text text-transparent"
        >
          Discover Your <span className="text-[#8CC63F]"> Dream Home </span>
        </motion.h1>

        {/* Project Showcase */}
        <div className="space-y-20">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  isEven ? "" : "md:flex-row-reverse"
                }`}
              >
                {/* Image Section */}
                <motion.div
                  className={`relative w-full ${
                    isEven ? "md:w-[60%]" : "md:w-[40%]"
                  } rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-500`}
                  whileHover={{ scale: 1.03 }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[400px] object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                  {/* Tags */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-white text-xs font-semibold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full hover:bg-[#8CC63F] hover:text-white transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Handover */}
                  {project.handover && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                      <span className="text-white text-sm font-medium bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
                        {project.handover}
                      </span>
                    </div>
                  )}
                </motion.div>

                {/* Content Section */}
                <motion.div
                  className={`w-full ${isEven ? "md:w-[40%]" : "md:w-[60%]"}`}
                  variants={textVariants}
                >
                  <h3 className="text-3xl font-bold text-gray-800 mb-4 hover:text-[#8CC63F] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Experience the pinnacle of modern architecture blended with
                    serene surroundings. Each project is designed to provide
                    unmatched comfort, exclusivity, and lifestyle luxury.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#8CC63F] text-white px-6 py-3 rounded-full font-medium shadow-md hover:bg-[#7AB82F] transition-all duration-300"
                  >
                    Explore Details →
                  </motion.button>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PropertyShowcase;
