import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, DollarSign } from 'lucide-react';

const RealEstateImageTextSection = () => {
  // Define the specific colors from your reference image
  const ACCENT_GREEN = '#8CC63F';
  const HEADING_DARK = '#1B2A41';
  const BACKGROUND_LIGHT = '#F8F8F8';

  // Animation variants for text and button (Slide-up effect)
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  // Animation variants for the image (Slide-in from left effect)
  const imageVariants = {
    hidden: { opacity: 0, x: -50, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.9, ease: "easeOut", delay: 0.2 }
    }
  };

  return (
    <section 
      style={{ backgroundColor: BACKGROUND_LIGHT }} 
      className="min-h-screen flex items-center justify-center py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        
        {/* Left Side: Animated Image/Video Placeholder */}
        <motion.div
          className="w-full h-80 md:h-[500px] bg-gray-200 rounded-xl overflow-hidden shadow-2xl"
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }} // Trigger when 40% of item is in view
        >
          {/* Real Estate Image */}
          <video
            src="/video/realesatesection.mp4"
            autoPlay
            muted
            alt="Modern real estate development"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Side: Animated Text Content */}
        <div className="flex flex-col justify-center space-y-6">
          {/* Sub-heading */}
          <motion.p
            className="text-sm font-semibold uppercase tracking-wider mb-2"
            style={{ color: ACCENT_GREEN }}
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            OUR CORE DIFFERENCE
          </motion.p>
          
          {/* Main Heading */}
          <motion.h2
            className="text-5xl md:text-6xl font-serif font-bold leading-16 text-gray-900"
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.1 }}
          >
            Invest with Vision, <br />
            Build Your <span style={{ color: ACCENT_GREEN }}>Dream Property</span>
          </motion.h2>

          {/* Description Paragraph */}
          <motion.p
            className="text-lg text-gray-700 leading-relaxed max-w-lg"
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2 }}
          >
            We empower investors and homeowners by leveraging market data and
            sustainable practices to ensure your properties deliver maximum
            returns and long-term value.
          </motion.p>
          
          {/* Feature Highlight */}
          <motion.div
             className="flex items-center space-x-2 text-md font-medium pt-2"
             variants={textVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3 }}
          >
              <DollarSign size={20} style={{ color: ACCENT_GREEN }} />
              <span style={{ color: HEADING_DARK }}>Optimized for ESG and ROI</span>
          </motion.div>

          {/* Button */}
          <motion.button
            className="flex items-center space-x-3 text-white font-semibold px-6 py-3 rounded-lg w-fit transition-all duration-300 shadow-lg mt-6"
            style={{ backgroundColor: ACCENT_GREEN }}
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, boxShadow: `0 8px 20px ${ACCENT_GREEN}99` }}
            whileTap={{ scale: 0.95 }}
          >
            <span>View Investment Opportunities</span>
            <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default RealEstateImageTextSection;