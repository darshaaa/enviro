import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const navItems = [
  { title: "Home", link: "/" },
  { title: "Property", link: "/property" },
  { title: "Services", link: "/services" },
  { title: "About Us", link: "/ourcompany" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="fixed top-6 left-1/2 transform -translate-x-1/2 w-[95%] md:w-[90%]
      bg-gray-500/40 backdrop-blur-md shadow-sm border border-gray-400/40 
      rounded-full px-6 py-3 z-50"
    >
      <div className="flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center space-x-3">
          <div className="bg-black text-white font-bold text-sm w-10 h-10 flex items-center justify-center rounded-full shadow-sm">
            SVP
          </div>
          <span className="text-white text-[16px] md:text-lg font-medium tracking-wide">
            SVP Developers & Promoters
          </span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-8 text-[15px] font-medium text-white">
          {navItems.map((item, index) => (
            <motion.li
              key={index}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative cursor-pointer"
            >
              <Link
                to={item.link}
                className="hover:text-white/80 transition-all duration-300"
              >
                {item.title}
              </Link>
            </motion.li>
          ))}

          <Link to="/contactus">
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 10px rgba(255,255,255,0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="flex items-center space-x-2 bg-white text-gray-900 font-semibold px-5 py-1.5 rounded-full shadow-md hover:bg-gray-100 transition-all duration-300"
            >
              <span>Contact Us</span>
              <ArrowUpRight size={16} className="text-blue-500" />
            </motion.button>
          </Link>
        </ul>

        {/* Mobile Menu Icon */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-white"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <AnimatePresence mode="wait">
            {menuOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <X size={26} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Menu size={26} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="dropdown"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute top-[100%] left-0 w-full mt-3 
            bg-gray-500/40 backdrop-blur-xl border border-gray-400/40 
            rounded-2xl py-6 shadow-lg md:hidden"
          >
            <ul className="flex flex-col items-center space-y-6 text-white text-[16px] font-medium">
              {navItems.map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.1, color: "#b2ff9e" }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="cursor-pointer"
                >
                  <Link
                    to={item.link}
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-[#b2ff9e] transition-all duration-300"
                  >
                    {item.title}
                  </Link>
                </motion.li>
              ))}

              <motion.div whileHover={{ scale: 1.05 }}>
                <Link to="/contactus" onClick={() => setMenuOpen(false)}>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 250 }}
                    className="bg-white text-gray-900 font-semibold px-6 py-2 rounded-full shadow-md mt-2 hover:bg-gray-200 transition-all duration-300"
                  >
                    Contact Us
                  </motion.button>
                </Link>
              </motion.div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
