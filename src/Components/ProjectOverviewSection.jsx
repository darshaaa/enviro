import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp } from 'lucide-react';

// --- Define Exact Colors from Reference Image ---
const BACKGROUND_COLOR_GOLD = '#FBF8F0';
const PRIMARY_TEXT_COLOR = '#333333';
const SECONDARY_TEXT_COLOR = '#666666';
const ACCENT_COLOR_BROWN = '#7D5A4C';
const LINK_HOVER_COLOR = '#B29272';

// --- Reusable Project Card Component ---
const ProjectCard = ({ project, index }) => {
  const isImageLeft = index % 2 === 0;

  const contentVariants = {
    hidden: { opacity: 0, x: isImageLeft ? 50 : -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: isImageLeft ? -50 : 50, scale: 0.98 },
    visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut", delay: 0.2 } },
  };

  return (
    <motion.div
      className={`grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch w-full`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}
    >
      {/* Image Column */}
      <motion.div
        className={`relative w-full h-[400px] md:h-[650px] overflow-hidden ${isImageLeft ? 'order-1 md:order-1' : 'order-1 md:order-2'}`}
        variants={imageVariants}
      >
        <img
          src={project.imageUrl}
          alt={project.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
        {project.unitNumber && (
          <div className="absolute bottom-4 left-4 bg-white/70 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-md text-sm font-semibold">
            {project.unitNumber}
          </div>
        )}
      </motion.div>

      {/* Text Content Column */}
      <motion.div
        className={`flex flex-col justify-center space-y-4 md:space-y-6 p-6 md:p-12 lg:p-16 ${isImageLeft ? 'order-2 md:order-2' : 'order-2 md:order-1'}`}
        variants={contentVariants}
      >
        <p className="text-sm uppercase tracking-wider font-medium font-sans" style={{ color: ACCENT_COLOR_BROWN }}>
          {project.category}
        </p>
        <h3 className="text-3xl md:text-4xl font-serif font-bold leading-tight" style={{ color: PRIMARY_TEXT_COLOR }}>
          {project.name}
        </h3>
        <p className="text-lg md:text-xl font-serif italic" style={{ color: PRIMARY_TEXT_COLOR }}>
          {project.location}
        </p>
        <p className="text-base md:text-lg leading-relaxed max-w-lg" style={{ color: SECONDARY_TEXT_COLOR }}>
          {project.description}
        </p>
        <p className="text-sm font-mono break-all" style={{ color: SECONDARY_TEXT_COLOR }}>
          {project.rera}
        </p>

        {/* Extra Points */}
        {project.extra && (
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            {project.extra.map((point, idx) => (
              <li key={idx} className="text-sm">{point}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 mt-6">
          {/* <button
            className="flex items-center space-x-3 text-lg transition-colors duration-200"
            style={{ color: ACCENT_COLOR_BROWN, '--hover-color': LINK_HOVER_COLOR }}
            onMouseOver={e => e.currentTarget.style.color = LINK_HOVER_COLOR}
            onMouseOut={e => e.currentTarget.style.color = ACCENT_COLOR_BROWN}
          >
            <span>View Project</span>
            <ArrowRight size={20} />
          </button> */}
          <a
            href="/project"
            className="text-base underline transition-colors duration-200"
            style={{ color: SECONDARY_TEXT_COLOR }}
            onMouseOver={e => e.currentTarget.style.color = PRIMARY_TEXT_COLOR}
            onMouseOut={e => e.currentTarget.style.color = SECONDARY_TEXT_COLOR}
          >
            All Projects
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Main Section Component ---
const ProjectOverviewSection = () => {
  const projects = [
    {
      name: "ONE EAST",
      category: "Lifestyle Villas Plots",
      location: "Between Whitefield & Hoskote, Bangalore East",
      description: "2800 sq.ft to 5600 sq.ft BUA. 4/5 Bhk Villas on 35'X40' | 35'X50' | 35'X57' | 40'X60' | 40'X70' Plots",
      rera: "PRM/KA/RERA/1250/304/PR/161224/007298",
      imageUrl: "https://images.unsplash.com/photo-1607109792980-a507686ae731?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
      unitNumber: "#21",
      extra: ["80%-85% loan available", "Best plot #1 in Bangalore East", "Gated community with amenities"]
    },
    {
      name: "The Grand Residence",
      category: "Luxury Apartments Plots",
      location: "Central Business District, Downtown Mysore",
      description: "1200 sq.ft to 2500 sq.ft. 2/3 BHK Apartments with stunning city views. Premium amenities and walking distance to key attractions.",
      rera: "PRM/KA/RERA/1251/450/PR/170101/008001",
      imageUrl: "https://images.unsplash.com/photo-1747854805840-9be7d5e360e6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
      extra: ["Home loans up to 80%", "Best apartment #1 in Mysore", "Premium amenities included"]
    },
    {
      name: "Green Valley Enclave",
      category: "Eco-Friendly Homes Plots",
      location: "Outer Ring Road, Green Valley Mysore",
      description: "2000 sq.ft to 4000 sq.ft. 3/4 BHK Eco-Homes with solar panels and rainwater harvesting. Serene environment with lush landscapes.",
      rera: "PRM/KA/RERA/1252/200/PR/170315/009123",
      imageUrl: "https://images.unsplash.com/photo-1587745890135-20db8c79b027?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      unitNumber: "#A7",
      extra: ["Loan available up to 85%", "Eco-friendly plots #1 in Mysore", "Solar-powered villas included"]
    },
    {
      name: "Skyline Towers",
      category: "Premium Plots",
      location: "Financial District, Tech Hub Mysore",
      description: "1500 sq.ft to 3000 sq.ft. Modern 2/3 BHK Condos with smart home features. Rooftop pool, gym, and concierge services.",
      rera: "PRM/KA/RERA/1253/600/PR/180520/010005",
      imageUrl: "https://imgs.search.brave.com/60W21_hE5goZLj3yuocc7sxBu7uobt1-fpDbC2hdXt4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sc2Nk/bi5ibG9iLmNvcmUu/d2luZG93cy5uZXQv/cHJvcGVydHkvcmVh/bGVzdGF0ZWFkLzAx/XzA4XzIwMjVfMTBf/NDlfMDBfMTAwMDA3/NDc0OS5qcGc",
      extra: ["80% loan available", "Best plot #1 in Tech Hub", "Smart home features included"]
    },
    {
      name: "Heritage Row Houses",
      category: "Classic Townhomes Plots",
      location: "Heritage Mysore",
      description: "1800 sq.ft to 3500 sq.ft. 3/4 BHK Townhomes with classic architecture and modern interiors. Close to historical landmarks.",
      rera: "PRM/KA/RERA/1254/100/PR/190708/011011",
      imageUrl: "https://imgs.search.brave.com/3sYP89-zypSB9oMRqwAs0xQ18OWQdduyI0_uoq7Uq0w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzlkL2Qz/LzQ2LzlkZDM0NjRh/ZWQ3ZTM5M2E5M2Qz/MDgzZTIzMDU3NjQ4/LmpwZw",
      unitNumber: "#C3",
      extra: ["Loan up to 85%", "Best townhome #1 in Mysore", "Close to heritage landmarks"]
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section style={{ backgroundColor: BACKGROUND_COLOR_GOLD }} className="dark:bg-gray-900">
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} index={index} />
      ))}

      <motion.button
        className="fixed bottom-8 right-8 p-3 rounded-full shadow-lg z-50 transition-colors duration-200"
        style={{ backgroundColor: ACCENT_COLOR_BROWN, color: BACKGROUND_COLOR_GOLD }}
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        whileHover={{ scale: 1.1, backgroundColor: LINK_HOVER_COLOR }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </motion.button>
    </section>
  );
};

export default ProjectOverviewSection;
