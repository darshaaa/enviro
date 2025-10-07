import React from "react";
import { motion } from "framer-motion";
import { Award, Clock, Heart } from "lucide-react";
import { useScroll, useTransform } from "framer-motion";

const ACCENT_COLOR = "#83b000";

const features = [
  {
    title: "Trusted Expertise",
    description:
      "We understand energy isn’t your primary business. As your advocate and consultant, we’ll help you craft and execute an energy strategy based on your assets, capabilities, and goals. Our track record speaks for itself.",
    icon: Award,
  },
  {
    title: "Full Lifecycle Vision",
    description:
      "Long-lasting energy infrastructure demands a long-term partner. We provide full-service full-lifecycle solutions, managing everything from design and engineering to permitting, finance, installation, and operations.",
    icon: Clock,
  },
  {
    title: "Partnership Focus",
    description:
      "We believe partnerships drive progress. Our relationships are built on transparency, trust, and long-term collaboration — not just transactions.",
    icon: Heart,
  },
];

// 1. Define the Stagger Container and Item Variants
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // The delay between each child element
      delayChildren: 0.1, // Small initial delay before the first child starts
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.2, 0.6, 0.3, 0.9],
    },
  },
};

// Original card fadeIn variant (will still be used for the right-side cards)
const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.2, 0.6, 0.3, 0.9],
    },
  },
});

export default function WhyWunder() {
  const targetRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section 
        ref={targetRef} 
        className="w-full bg-[#f8f8f8] py-24 px-6 md:px-20 grid md:grid-cols-2 gap-16 items-center overflow-hidden"
    >
      
      {/* Left Side: Text and Title - Now uses the STAGGERING CONTAINER */}
      <motion.div
        variants={container} // Apply container variant
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }} // Trigger early
        className="max-w-xl space-y-4"
        style={{ y: yParallax }}
      >
        <motion.p 
          variants={item} // Apply item variant
          className="text-base uppercase tracking-[0.2em] font-bold"
          style={{ color: ACCENT_COLOR }}
        >
          Our Core Difference
        </motion.p>
        
        <motion.h2 // Apply item variant
            variants={item}
            className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          Get more value out of your properties with{" "}
          <span 
            className="inline-block text-transparent"
            style={{ WebkitTextStroke: `2px ${ACCENT_COLOR}`, color: 'transparent' }}
          >
            Wunder
          </span>
        </motion.h2>
        
        <motion.p // Apply item variant
            variants={item} 
            className="text-xl text-gray-600 pt-4"
        >
            We're not just a service provider; we're your dedicated partner in sustainable energy infrastructure.
        </motion.p>
      </motion.div>
      {/* --- */}

      {/* Right Side: Animated Feature Cards (Staggered already) */}
      <div className="flex flex-col space-y-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              // This still uses the original staggered fadeIn helper function
              variants={fadeIn(0.2 + index * 0.2)} 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              whileHover={{
                scale: 1.03,
                backgroundColor: "rgba(131, 176, 0, 0.05)", 
                boxShadow: "0 15px 30px rgba(0, 0, 0, 0.1)",
                transition: { duration: 0.3 },
              }}
              className="relative flex items-start rounded-2xl border border-gray-100 p-8 bg-white shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Decorative Accent behind Icon */}
              <div 
                  className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-[#e8ffaa] to-white rounded-bl-full opacity-60"
                  style={{ transform: 'translate(20%, -20%)' }}
              ></div>

              {/* Icon Section - Continuous animation */}
              <motion.div
                initial={{ rotate: -10, scale: 0.8 }}
                animate={{ 
                    rotate: 0, 
                    scale: 1, 
                    transition: { 
                        duration: 0.6, 
                        ease: "easeOut", 
                        delay: 0.2 + index * 0.2 
                    } 
                }}
                whileInView={{
                    rotate: [-2, 2, -2],
                    transition: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }
                }}
                viewport={{ once: true }}
                className="p-3 mr-6 flex-shrink-0 rounded-xl"
                style={{ backgroundColor: ACCENT_COLOR }}
              >
                <Icon size={28} className="text-white" />
              </motion.div>

              {/* Text Content */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
              
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}