import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Clock, Heart } from "lucide-react";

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

const containerLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const leftItem = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.2, 0.6, 0.3, 0.9] },
  },
};

const rightItem = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.2, 0.6, 0.3, 0.9] },
  },
};

export default function WhyWunder() {
  const targetRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityShift = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <motion.section
      ref={targetRef}
      style={{
        background: `radial-gradient(circle at 30% 30%, rgba(240,250,235,0.6), rgba(255,255,255,0.9))`,
        backgroundPositionY: bgY,
        opacity: opacityShift,
      }}
      className="relative w-full py-24 px-6 md:px-20 grid md:grid-cols-2 gap-16 items-center overflow-hidden"
    >
      {/* Background accents */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-white via-[#f6fbe9] to-[#edf8da] -z-10"
        style={{ y: yParallax }}
      />
      <motion.div
        className="absolute -top-32 -left-24 w-96 h-96 bg-[#83b000]/10 rounded-full blur-3xl"
        style={{ scale: useTransform(scrollYProgress, [0, 1], [1, 1.3]) }}
      />
      <motion.div
        className="absolute -bottom-32 right-0 w-[400px] h-[400px] bg-[#83b000]/5 rounded-full blur-3xl"
        style={{ scale: useTransform(scrollYProgress, [0, 1], [1.2, 0.9]) }}
      />

      {/* LEFT SIDE TEXT (comes from left) */}
      <motion.div
        variants={containerLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-xl space-y-5"
        style={{ y: yParallax }}
      >
        <motion.p
          variants={leftItem}
          className="text-base uppercase tracking-[0.2em] font-bold"
          style={{ color: ACCENT_COLOR }}
        >
          Our Core Difference
        </motion.p>

        <motion.h2
          variants={leftItem}
          className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight"
        >
          Get more value out of your properties with{" "}
          <span style={{ color: ACCENT_COLOR }}>Wunder</span>
        </motion.h2>

        <motion.p
          variants={leftItem}
          className="text-xl text-gray-700 pt-4 leading-relaxed"
        >
          We're not just a service provider; we're your dedicated partner in
          sustainable energy infrastructure.
        </motion.p>
      </motion.div>

      {/* RIGHT SIDE CARDS (come from right) */}
      <div className="flex flex-col space-y-10">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              variants={rightItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: "0 20px 35px rgba(131,176,0,0.15)",
                backgroundColor: "rgba(255,255,255,0.97)",
                transition: { duration: 0.4 },
              }}
              style={{
                y: useTransform(scrollYProgress, [0, 1], [0, -index * 20]),
              }}
              className="relative flex items-start rounded-3xl border border-[#e6efc5] p-8 bg-white/90 shadow-xl transition-all duration-500 overflow-hidden backdrop-blur-sm"
            >
              {/* glowing aura behind icon */}
              <motion.div
                className="absolute top-0 left-0 w-28 h-28 rounded-full bg-[#83b000]/10 blur-2xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* ICON */}
              <motion.div
                initial={{ rotate: -15, scale: 0.8 }}
                animate={{
                  rotate: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    ease: "easeOut",
                    delay: 0.2 + index * 0.2,
                  },
                }}
                whileInView={{
                  rotate: [-3, 3, -3],
                  transition: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                viewport={{ once: true }}
                className="p-4 mr-6 flex-shrink-0 rounded-xl shadow-md"
                style={{ backgroundColor: ACCENT_COLOR }}
              >
                <Icon size={30} className="text-white" />
              </motion.div>

              {/* TEXT */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-700 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
