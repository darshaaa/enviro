import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Droplet, Trees, Home, Building2, School, Route, Zap } from "lucide-react"; // ✅ Replaced Road with Route

// --- Color Palette ---
const BACKGROUND_COLOR_GOLD = "#FBF8F0";
const PRIMARY_TEXT_COLOR = "#333333";
const SECONDARY_TEXT_COLOR = "#666666";
const ACCENT_COLOR_BROWN = "#7D5A4C";
const LINK_HOVER_COLOR = "#B29272";

// --- Icon Mapper (to automatically assign icons based on keywords) ---
const getFeatureIcon = (feature) => {
  const lower = feature.toLowerCase();
  if (lower.includes("water")) return <Droplet size={18} />;
  if (lower.includes("electric")) return <Zap size={18} />;
  if (lower.includes("road")) return <Route size={18} />; // ✅ replaced Road → Route
  if (lower.includes("green") || lower.includes("lake")) return <Trees size={18} />;
  if (lower.includes("plot") || lower.includes("layout")) return <Home size={18} />;
  if (lower.includes("school") || lower.includes("college")) return <School size={18} />;
  if (lower.includes("connectivity") || lower.includes("hub")) return <Building2 size={18} />;
  return <Trees size={18} />;
};

// --- Project Card Component ---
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
      className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch w-full"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}
    >
      {/* --- Image --- */}
      <motion.div
        className={`relative w-full h-[400px] md:h-[650px] overflow-hidden ${
          isImageLeft ? "order-1 md:order-1" : "order-1 md:order-2"
        }`}
        variants={imageVariants}
      >
        <img
          src={project.imageUrl}
          alt="Project"
          className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out hover:scale-105"
        />
      </motion.div>

      {/* --- Text Content --- */}
      <motion.div
        className={`flex flex-col justify-center space-y-4 md:space-y-6 p-6 md:p-12 lg:p-16 ${
          isImageLeft ? "order-2 md:order-2" : "order-2 md:order-1"
        }`}
        variants={contentVariants}
      >
        {/* --- Main Heading (Area) --- */}
        <h2
          className="font-serif font-bold text-3xl md:text-5xl leading-tight relative inline-block"
          style={{ color: PRIMARY_TEXT_COLOR }}
        >
          {project.area}
          <span
            className="absolute left-0 -bottom-2 w-20 h-1 rounded-full"
            style={{ backgroundColor: ACCENT_COLOR_BROWN }}
          ></span>
        </h2>

        {/* --- Highlights --- */}
        <ul className="list-none space-y-3 mt-6">
          {project.highlights.map((item, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 text-base md:text-lg"
              style={{ color: SECONDARY_TEXT_COLOR }}
            >
              {getFeatureIcon(item)}
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* --- Approval & Loan Info --- */}
        <div className="mt-4 space-y-1 text-sm md:text-base font-medium">
          <p style={{ color: ACCENT_COLOR_BROWN }}>
            <span className="font-semibold">Approval:</span> {project.approval}
          </p>
          <p style={{ color: ACCENT_COLOR_BROWN }}>
            <span className="font-semibold">Loan Availability:</span>{" "}
            {project.loanAvailability}
          </p>
        </div>

        {/* --- Features with Icons --- */}
        {project.features && (
          <div className="mt-4">
            <p
              className="font-semibold mb-3 text-sm uppercase tracking-wide"
              style={{ color: ACCENT_COLOR_BROWN }}
            >
              Features
            </p>
            <ul className="space-y-2">
              {project.features.map((f, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-base md:text-lg"
                  style={{ color: SECONDARY_TEXT_COLOR }}
                >
                  {getFeatureIcon(f)}
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* --- View All Projects Link --- */}
        <a
          href="/project"
          className="mt-6 inline-block underline transition-colors duration-200 text-lg font-medium"
          style={{ color: SECONDARY_TEXT_COLOR }}
          onMouseOver={(e) =>
            (e.currentTarget.style.color = PRIMARY_TEXT_COLOR)
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.color = SECONDARY_TEXT_COLOR)
          }
        >
          View All Projects
        </a>
      </motion.div>
    </motion.div>
  );
};

// --- Main Overview Section ---
const ProjectOverviewSection = () => {
  const projects = [
    {
      area: "Bannur Road, Mysore",
      highlights: [
        "Near top schools, colleges, and resorts",
        "Surrounded by established residential layouts",
        "Peaceful environment with full amenities",
      ],
      approval: "MUDA Approved",
      loanAvailability: "80% – 85%",
      features: ["Wide roads", "Water & electricity", "Green surroundings"],
      imageUrl: "/Img/mynagar.png",
    },
    {
      area: "Bogadi Road, Mysore",
      highlights: [
        "Close to city colleges and upcoming IT hub",
        "Easy access to Mysore Ring Road",
        "Rapidly developing residential zone",
      ],
      approval: "RERA: PRM/KA/RERA/1251/450/PR/170101/008001",
      loanAvailability: "Up to 80%",
      features: ["Premium plots", "Good connectivity", "Ideal for investment"],
      imageUrl: "/Img/jjNagar.png",
    },
    {
      area: "Yelawala, Mysore",
      highlights: [
        "Near industries, colleges & temples",
        "Calm lakeside environment",
        "Excellent potential for growth",
      ],
      approval: "RERA: PRM/KA/RERA/1252/200/PR/170315/009123",
      loanAvailability: "Up to 85%",
      features: ["Lake-view plots", "Spacious roads", "Green zone locality"],
      imageUrl: "/Img/Lake.png",
    },
    {
      area: "Nanjangud Road, Mysore",
      highlights: [
        "Close to schools and hospitals",
        "Connected to Mysore-Nanjangud Highway",
        "Emerging residential corridor",
      ],
      approval: "RERA: PRM/KA/RERA/1253/600/PR/180520/010005",
      loanAvailability: "Up to 80%",
      features: ["Well-planned layout", "Easy road access", "High resale value"],
      imageUrl: "/Img/shivma.png",
    },
    {
      area: "Jettihundi, Mysore",
      highlights: [
        "Close to city colleges & public amenities",
        "Nature-friendly surroundings",
        "Ready-to-build plots with appreciation value",
      ],
      approval: "RERA: PRM/KA/RERA/1254/100/PR/190708/011011",
      loanAvailability: "Up to 85%",
      features: ["Modern amenities", "Peaceful setting", "Green landscapes"],
      imageUrl: "/Img/vana.png",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}>
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} index={index} />
      ))}

      {/* Scroll-to-Top Button */}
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
