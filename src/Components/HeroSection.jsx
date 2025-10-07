// src/components/HeroSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HeroSection = ({ startDelay = 0.2 }) => {
  const ACCENT_COLOR = "#83b000";

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: startDelay,
      },
    },
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-20 bg-black">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/video/realesatesection.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/40 z-0"></div>

      {/* Floating Glows */}
      <motion.div
        className="absolute w-64 h-64 bg-[#83b000]/20 rounded-full blur-3xl top-10 left-10"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-[#83b000]/10 rounded-full blur-3xl bottom-20 right-20"
        animate={{ y: [0, -40, 0], x: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl w-full flex flex-col items-center text-center mt-24 md:mt-72">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight md:leading-[1.2] uppercase w-full"
          >
            Discover Your Dream Property
          </motion.h1>

          <motion.p
            variants={item}
            className="text-lg md:text-xl text-white/80 font-medium max-w-2xl mx-auto"
          >
            Find the perfect property in Mysore with trusted, verified listings —
            from luxury villas to MUDA-approved sites.
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/70"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <ChevronDown size={36} className="animate-pulse" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
