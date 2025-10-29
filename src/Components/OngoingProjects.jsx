import React from "react";
import { motion } from "framer-motion";
import { MapPin, Home, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

const ONGOING_PROJECTS = [
  {
    id: 1,
    name: "My Nagar Sites Mysore by TrueValue Developers",
    location: "My Nagar Layout, Bannur Road, Mysore",
    type: "MUDA Approved Residential Layout",
    details: "30x40 | 30x50 | 40x60 North, East, and West facing sites",
    extra: [
      "80%-85% loan available",
      "Prime plots in Bannur Road",
      "Wide asphalted roads",
      "Water & electricity supply",
      "Underground drainage system",
      "Lush green surroundings",
      "Ready for immediate registration",
      "Children’s play area & parks",
      "Excellent connectivity to major landmarks",
    ],
    image: "/Img/mynagar.png",
    link: "/project/mynagar",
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
      "Excellent neighborhood and access to schools and malls",
      "Well-planned roads and street lighting",
    ],
    image: "/Img/jjNagar.png",
    link: "/project/jjenclave",
  },
  {
    id: 3,
    name: "Vaishakh Lake View Enclave - Yelawala, Mysore",
    location: "Yelawala, Mysore",
    type: "Premium Residential Plots",
    details:
      "Ideal for dream homes, commercial ventures, or smart investments",
    extra: [
      "Loan available up to 85%",
      "Prime location in Yelawala, Mysore",
      "Ideal for residential or commercial investment",
      "Peaceful lakeside surroundings",
      "Close to major city conveniences",
    ],
    image: "/Img/Lake.png",
    link: "/project/lakeview",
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
      "Developed neighborhood and strong connectivity",
    ],
    image: "/Img/shivma.png",
    link: "/project/shivam",
  },
  {
    id: 5,
    name: "Vanasiri - Jettihundi, Mysore",
    location: "Jettihundi, Mysore",
    type: "Premium Plotted Development",
    details:
      "Ready-to-move premium plots with modern amenities and greenery",
    extra: [
      "Loan up to 85%",
      "Modern living in a natural setting",
      "Ready-to-move premium plots",
      "Surrounded by lush greenery and parks",
    ],
    image: "/Img/vana.png",
    link: "/project/vanasiri",
  },
];

const ACCENT_COLOR = "text-orange-500";

const OngoingProjects = () => {
  return (
    <div style={{ paddingTop: "100px" }} className="bg-[#FBF8F0] min-h-screen">
      <Navbar />

      {/* Header Section */}
      <section className="py-20 text-center">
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
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Explore premium plotted developments in Mysore designed for modern
          living and smart investment.
        </p>
      </section>

      {/* Project Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        {ONGOING_PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group"
          >
            {/* Image with Overlay */}
            <div className="relative h-64 md:h-80 overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="uppercase text-sm font-semibold opacity-80">
                  {project.type}
                </p>
                <h3 className="text-2xl font-bold">{project.name}</h3>
              </div>
            </div>

            {/* Project Info */}
            <div className="p-6 space-y-4">
              <div className="flex items-center text-gray-700">
                <MapPin size={18} className="mr-2 text-orange-500" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Zap size={18} className="mr-2 text-orange-500" />
                <span>{project.details}</span>
              </div>

              <ul className="list-disc ml-6 text-gray-600 text-sm space-y-1">
                {project.extra.slice(0, 4).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              {/* Button */}
              <div className="pt-4">
                <Link
                  to={project.link}
                  className="inline-flex items-center bg-black text-white font-semibold px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300"
                >
                  View Details <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <Footer />
    </div>
  );
};

export default OngoingProjects;
