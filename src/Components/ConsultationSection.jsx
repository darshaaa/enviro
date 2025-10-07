import React from "react";
import { motion } from "framer-motion";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

const ConsultationSection = () => {
  // Animation Variants
  const fadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay, ease: "easeOut" },
    },
  });

  return (
    <section className="relative overflow-hidden bg-[#F8F8F8] py-24 md:py-32">
      {/* Decorative Background Shapes */}
      {/* <div className="absolute -top-40 -right-40 w-[400px] h-[400px] bg-[#8CC63F]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#A8E063]/10 rounded-full blur-3xl"></div> */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left Section: Text + Form */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          variants={fadeIn(0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Main Heading */}
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight"
            variants={fadeIn(0.2)}
          >
            Schedule Your <span className="text-[#8CC63F]">Free Consultation</span>
          </motion.h1>

          <motion.p
            className="text-lg text-gray-600 mb-10 max-w-lg mx-auto lg:mx-0"
            variants={fadeIn(0.3)}
          >
            Connect directly with our expert to explore investment opportunities and property insights tailored just for you.
          </motion.p>

          {/* Social Buttons */}
          <motion.div
            className="flex justify-center lg:justify-start gap-6 mb-12"
            variants={fadeIn(0.4)}
          >
            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#8CC63F] text-white font-medium shadow-md hover:shadow-lg hover:bg-[#7AB82F] transition-all duration-300">
              <FaTelegramPlane className="text-lg" /> Telegram
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-800 border border-gray-200 font-medium shadow-md hover:shadow-lg hover:bg-gray-50 transition-all duration-300">
              <FaWhatsapp className="text-lg text-green-600" /> WhatsApp
            </button>
          </motion.div>
        </motion.div>

        {/* Right Section: Image */}
        <motion.div
          className="relative flex-1 flex justify-center lg:justify-end"
          variants={fadeIn(0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Glow Background */}
          <div className="absolute -inset-6 bg-[#8CC63F]/10 blur-3xl rounded-full"></div>

          <motion.img
            src="https://images.pexels.com/photos/3762804/pexels-photo-3762804.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt="Tamara Getigezheva"
            className="relative z-10 w-[480px] md:w-[650px] rounded-3xl shadow-2xl border-4 border-white object-cover"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          />

          {/* Floating Name Card */}
          <motion.div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg text-center"
            variants={fadeIn(0.8)}
          >
            <p className="font-semibold text-gray-800 text-lg">
              Tamara Getigezheva
            </p>
            <p className="text-sm text-gray-500">Founder & CEO</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConsultationSection;
