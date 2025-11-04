import React from "react";
import { motion } from "framer-motion";

const Herosection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/video/realesatesection.mp4"
        autoPlay
        muted
        loop
        preload="auto"
        playsInline
      ></video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-serif tracking-wide "
        >
          BUILDING <br /> DREAM <br /> PLOTS{" "}
          <span className="text-amber-400 italic font-signature text-6xl md:text-8xl">
            Spaces
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 text-base md:text-lg text-gray-200 max-w-4xl leading-relaxed"
        >
          Step into your own slice of paradise. We’re dedicated to turning your
          dream plot into a reality , built on trust, full support, easy loan
          assistance, and the best price guaranteed.
        </motion.p>

        {/* <p className="mt-10 text-xs text-gray-300">
          PRM/KA/RERA/1250/304/PR/300923/006296
        </p> */}
      </div>
    </div>
  );
};

export default Herosection;
