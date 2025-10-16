import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp } from "lucide-react";

// --- Define Exact Colors from Reference Image ---
const BACKGROUND_COLOR_GOLD = "#FBF8F0";
const PRIMARY_TEXT_COLOR = "#333333";
const SECONDARY_TEXT_COLOR = "#666666";
const ACCENT_COLOR_BROWN = "#7D5A4C";
const LINK_HOVER_COLOR = "#B29272";

// --- Reusable Project Card Component ---
const ProjectCard = ({ project, index }) => {
  const isImageLeft = index % 2 === 0;

  const contentVariants = {
    hidden: { opacity: 0, x: isImageLeft ? 50 : -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: isImageLeft ? -50 : 50, scale: 0.98 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
    },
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
        className={`relative w-full h-[400px] md:h-[650px] overflow-hidden ${
          isImageLeft ? "order-1 md:order-1" : "order-1 md:order-2"
        }`}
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
        className={`flex flex-col justify-center space-y-4 md:space-y-6 p-6 md:p-12 lg:p-16 ${
          isImageLeft ? "order-2 md:order-2" : "order-2 md:order-1"
        }`}
        variants={contentVariants}
      >
        <p
          className="text-sm uppercase tracking-wider font-medium font-sans"
          style={{ color: ACCENT_COLOR_BROWN }}
        >
          {project.category}
        </p>
        <h3
          className="text-3xl md:text-4xl font-serif font-bold leading-tight"
          style={{ color: PRIMARY_TEXT_COLOR }}
        >
          {project.name}
        </h3>
        <p
          className="text-lg md:text-xl font-serif italic"
          style={{ color: PRIMARY_TEXT_COLOR }}
        >
          {project.location}
        </p>
        <p
          className="text-base md:text-lg leading-relaxed max-w-lg"
          style={{ color: SECONDARY_TEXT_COLOR }}
        >
          {project.description}
        </p>
        <p
          className="text-sm font-mono break-all"
          style={{ color: SECONDARY_TEXT_COLOR }}
        >
          {project.rera}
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
            onMouseOver={(e) =>
              (e.currentTarget.style.color = PRIMARY_TEXT_COLOR)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.color = SECONDARY_TEXT_COLOR)
            }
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
      name: "My Nagar Sites Mysore by SVP Developers",
      category: "SVP Developers & Promoters presents MUDA Approved",
      location: "My Nagar Layout” Bannur Road, Mysore",
      description:
        "At ‘My Nagar Layout’ you get site facing of North, East, West with dimensions being 30*40 | 30*50 & 40*60.",
      rera: "My Nagar Layout” which is surrounded by known Schools, Colleges, Resorts & Residential Layouts. MUDA Approved ‘My Nagar Layout’ offers a rich greenside part of Mysore with wide roads, inclusive of all basic facilities like water, electricity, garden, and more.",
      imageUrl: "/Img/mynagar.png",
      unitNumber: "#21",
      extra: ["80%-85% loan available", "Best plot #1 in Bangalore East"],
    },
    {
      name: "JJ Enclave - Bogadi Road, Mysore",
      category: "Flagship residential layout on Bogadi Road",
      location: "Bogadi Road, Mysore",
      description:
        "Premium plots for sale in Bogadi Road, Mysore by SVP Developers. A prime investment opportunity in one of Mysore’s fastest-growing areas.",
      rera: "PRM/KA/RERA/1251/450/PR/170101/008001",
      imageUrl: "/Img/jjNagar.png",
      extra: [
        "Home loans up to 80%",
        "Located in rapidly developing Bogadi area",
      ],
    },

    {
      name: "Vaishakh Lake View Enclave - Yelawala, Mysore",
      category: "Premium residential plots in Yelawala",
      location: "Yelawala, Mysore",
      description:
        "Explore premium sites for sale in Yelawala, Mysore by SVP Developers & Promoters. Ideal for dream homes, commercial ventures, or smart investments in a fast-developing area.",
      rera: "PRM/KA/RERA/1252/200/PR/170315/009123",
      imageUrl: "/Img/Lake.png",
      unitNumber: "#A7",
      extra: [
        "Loan available up to 85%",
        "Prime location in Yelawala, Mysore",
        "Ideal for residential or commercial investment",
      ],
    },

    {
      name: "Shivam Layout - Nanjangud Road, Mysore",
      category: "Flagship residential layout on Nanjangud Road",
      location: "Nanjangud Road, Mysore",
      description:
        "Premium plots for sale in Nanjangud Road, Mysore by SVP Developers. A perfect opportunity to build your dream home or make a smart investment in a fast-growing area.",
      rera: "PRM/KA/RERA/1253/600/PR/180520/010005",
      imageUrl: "/Img/shivma.png",
      extra: [
        "80% loan available",
        "Prime plots in Nanjangud Road",
        "Ideal for home or investment",
      ],
    },

    {
      name: "Vanasiri - Jettihundi, Mysore",
      category: "Premium plotted development near Jettihundi",
      location: "Jettihundi, Mysore",
      description:
        "Vanasiri by SVP Developers offers ready-to-move premium plots near Jettihundi, Mysore. Perfect for building your dream home with modern amenities and a serene environment.",
      rera: "PRM/KA/RERA/1254/100/PR/190708/011011",
      imageUrl:
        "/Img/vana.png",
      unitNumber: "#C3",
      extra: [
        "Loan up to 85%",
        "Ready-to-move premium plots",
        "Modern living in a natural setting",
      ],
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}
      className="dark:bg-gray-900"
    >
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} index={index} />
      ))}

      <motion.button
        className="fixed bottom-8 right-8 p-3 rounded-full shadow-lg z-50 transition-colors duration-200"
        style={{
          backgroundColor: ACCENT_COLOR_BROWN,
          color: BACKGROUND_COLOR_GOLD,
        }}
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
