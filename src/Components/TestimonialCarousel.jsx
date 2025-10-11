import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';

// --- Data for Testimonials (Real Estate Focused) ---
const testimonials = [
  {
    id: 1,
    quote: "The team didn't just find us a house; they found us a community. The process was seamless, transparent, and truly felt guided by experts.",
    name: "Sarah & David H.",
    title: "Home Buyer, Central Park Residences",
    rating: 5,
  },
  {
    id: 2,
    quote: "Our investment property closed quicker than expected, thanks to their proactive approach. Excellent ROI analysis and support from start to finish.",
    name: "Michael Chen",
    title: "Real Estate Investor",
    rating: 5,
  },
  {
    id: 3,
    quote: "Selling our home was stress-free. The marketing was top-tier, featuring professional photography and virtual tours that drove serious interest.",
    name: "Aisha Sharma",
    title: "Home Seller, Heritage Row",
    rating: 4,
  },
  {
    id: 4,
    quote: "They provided invaluable guidance on sustainable upgrades, which significantly boosted our property's value and appeal to modern buyers.",
    name: "James K.",
    title: "Commercial Property Owner",
    rating: 5,
  },
];

// --- Custom 3D Card Animation Variants ---
const cardVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 1000 : -1000, // Starts far left or far right
    opacity: 0,
    rotateY: direction > 0 ? 20 : -20, // Initial 3D tilt
    scale: 0.8,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    rotateY: 0, // No tilt in center
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
    }
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000, // Exits opposite side of entry
    opacity: 0,
    rotateY: direction < 0 ? 20 : -20,
    scale: 0.8,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
    }
  })
};

// --- Helper component for rendering stars ---
const RatingStars = ({ rating }) => (
  <div className="flex space-x-0.5">
    {Array(5).fill(0).map((_, i) => (
      <Star 
        key={i} 
        size={18} 
        className={i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"} 
      />
    ))}
  </div>
);


// --- Main Component ---
const TestimonialCarousel = () => {
  const [[page, direction], setPage] = useState([0, 0]);
  const testimonialIndex = page % testimonials.length;

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection]);
  };
  
  // Custom colors matching the previous elegant design
  const PRIMARY_TEXT_COLOR = '#333333';
  const ACCENT_COLOR_BROWN = '#7D5A4C';
  const BACKGROUND_COLOR_GOLD = '#FBF8F0';

  return (
    <section 
      style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}
      className="py-20 md:py-32 overflow-hidden relative"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4" style={{ color: PRIMARY_TEXT_COLOR }}>
            What Our Clients Say
          </h2>
          <p className="text-lg" style={{ color: ACCENT_COLOR_BROWN }}>
            Trusted by the community for exceptional real estate service.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative h-96 flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-full max-w-xl p-8 bg-white rounded-lg shadow-xl cursor-grab active:cursor-grabbing transform-gpu"
              style={{ minHeight: '320px' }}
              // Drag functionality for interaction
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(e, { offset, velocity }) => {
                const swipePower = offset.x / velocity.x;
                if (swipePower < -50) {
                  paginate(1);
                } else if (swipePower > 50) {
                  paginate(-1);
                }
              }}
            >
              <RatingStars rating={testimonials[testimonialIndex].rating} />
              
              <p className="text-xl md:text-2xl font-serif italic my-6 leading-relaxed" style={{ color: PRIMARY_TEXT_COLOR }}>
                "{testimonials[testimonialIndex].quote}"
              </p>
              
              <div className="pt-4 border-t border-gray-100">
                <p className="font-semibold text-lg" style={{ color: PRIMARY_TEXT_COLOR }}>
                  {testimonials[testimonialIndex].name}
                </p>
                <p className="text-sm" style={{ color: ACCENT_COLOR_BROWN }}>
                  {testimonials[testimonialIndex].title}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Navigation Controls */}
        <div className="flex justify-center space-x-8 mt-12">
          <button
            onClick={() => paginate(-1)}
            className="p-3 rounded-full transition-colors duration-300"
            style={{ backgroundColor: ACCENT_COLOR_BROWN, color: BACKGROUND_COLOR_GOLD }}
            aria-label="Previous Testimonial"
          >
            <ArrowLeft size={24} />
          </button>
          
          <button
            onClick={() => paginate(1)}
            className="p-3 rounded-full transition-colors duration-300"
            style={{ backgroundColor: ACCENT_COLOR_BROWN, color: BACKGROUND_COLOR_GOLD }}
            aria-label="Next Testimonial"
          >
            <ArrowRight size={24} />
          </button>
        </div>
        
        {/* Dots Indicator */}
        <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, idx) => (
                <div
                    key={idx}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        testimonialIndex === idx ? 'w-6' : ''
                    }`}
                    style={{ backgroundColor: testimonialIndex === idx ? ACCENT_COLOR_BROWN : 'lightgray' }}
                    onClick={() => setPage([idx, idx > testimonialIndex ? 1 : -1])}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;