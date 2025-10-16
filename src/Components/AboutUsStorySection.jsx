import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion'; // Import necessary hooks
import { ArrowUp } from 'lucide-react'; // For the scroll-to-top button

// --- Define Colors for Consistency ---
const BACKGROUND_COLOR_GOLD = '#FBF8F0';
const PRIMARY_TEXT_COLOR = '#333333';
const ACCENT_COLOR_GOLD_TEXT = '#B29272';
const ACCENT_COLOR_BROWN = '#7D5A4C';


// --- Data for the Image Gallery ---
const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1607109792980-a507686ae731?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    alt: "Global housing community statue",
    caption: "Our Global Vision",
    delay: 0.2,
    initialY: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1747854805840-9be7d5e360e6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    alt: "Community entrance with gate",
    caption: "Welcoming Neighborhoods",
    delay: 0.4,
    initialY: 30,
  },
  {
    src: "https://images.unsplash.com/photo-1587745890135-20db8c79b027?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    alt: "Billiards table in recreation room",
    caption: "Recreational Spaces",
    delay: 0.6,
    initialY: 0,
  },
  {
    src: "https://imgs.search.brave.com/60W21_hE5goZLj3yuocc7sxBu7uobt1-fpDbC2hdXt4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sc2Nk/bi5ibG9iLmNvcmUu/d2luZG93cy5uZXQv/cHJvcGVydHkvcmVh/bGVzdGF0ZWFkLzAx/XzA4XzIwMjVfMTBf/NDlfMDBfMTAwMDA3/NDc0OS5qcGc",
    alt: "Person jogging on a pathway",
    caption: "Green Pathways",
    delay: 0.8,
    initialY: 30,
  },
  {
    src: "https://imgs.search.brave.com/3sYP89-zypSB9oMRqwAs0xQ18OWQdduyI0_uoq7Uq0w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzlkL2Qz/LzQ2LzlkZDM0NjRh/ZWQ3ZTM5M2E5M2Qz/MDgzZTIzMDU3NjQ4/LmpwZw",
    alt: "Modern row houses at dusk",
    caption: "Modern Living",
    delay: 1.0,
    initialY: 0,
  },
];


// --- Motion Variants for Headline Text (Entrance Animation - retained) ---
const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

// --- Motion Variants for Image Cards (Entrance Animation - retained) ---
const imageCardVariants = {
  hidden: (initialY) => ({ opacity: 0, y: initialY + 50, scale: 0.9 }),
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      duration: 0.8,
    }
  }
};


// --- Main About Us Story Section Component ---
const AboutUsStorySection = () => {
  // 1. Get Scroll Progress
  const { scrollYProgress } = useScroll();

  // 2. Parallax Transform for Headline (moves 50px up over the scroll range)
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  
  // 3. Simulated Parallax Transform for Image Grid (moves 100px up over the scroll range)
  // We'll use a local scroll target (ref) for more control in a larger app, 
  // but for simplicity here, we'll use a global scroll transform.
  const imageGridY = useTransform(scrollYProgress, [0, 1], [0, -100]); 

  // Function to scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <section
      style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}
      className="py-20 md:py-32 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Headline Section - Now with Scroll-based Parallax */}
        <motion.div 
            className="max-w-4xl mb-20 md:mb-28 lg:mb-36 mx-auto md:mx-0 text-center md:text-left"
            style={{ y: headlineY }} // Apply the parallax effect here
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-tight"
            style={{ color: PRIMARY_TEXT_COLOR }}
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            FIND YOUR PERFECT PLOT <br />
            IN THRIVING NEIGHBORHOODS<br />
             AND CITIES LIKE MYSORE & BANGALORE <motion.span
              className="inline-block font-script italic relative z-10"
              style={{ color: ACCENT_COLOR_GOLD_TEXT, fontFamily: 'serif' }}
              variants={textVariants}
              transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            >
              Stories & History
            </motion.span>
          </motion.h2>
        </motion.div>

        {/* Image Gallery Grid - Now with Scroll-based Lift */}
        <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 justify-center items-end"
            style={{ y: imageGridY }} // Apply the parallax lift effect here
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative w-full overflow-hidden group cursor-pointer"
              style={{
                height: index % 2 === 0 ? '280px' : '320px',
                marginBottom: image.initialY,
              }}
              variants={imageCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={image.initialY}
              transition={{ delay: image.delay }}
              whileHover={{ scale: 1.03, zIndex: 10, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {/* Optional: Caption Overlay on Hover */}
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-sm font-semibold">{image.caption}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll to Top Button (reused) */}
      <motion.button
        className="fixed bottom-8 right-8 p-3 rounded-full shadow-lg z-50 transition-colors duration-200"
        style={{ backgroundColor: ACCENT_COLOR_BROWN, color: BACKGROUND_COLOR_GOLD }}
        onClick={scrollToTop}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </motion.button>
    </section>
  );
};

export default AboutUsStorySection;