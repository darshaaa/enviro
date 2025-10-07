import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const navItems = [
  { title: "Home", link: "/" },
  { title: "Services", link: "services" },
  { title: "property", link: "property" },
  { title: "Our Company", link: "ourcompany" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50 border-b border-gray-100"
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-4">
        {/* Left: Logo */}
        <motion.div
          whileHover={{ scale: 1.08, rotate: 2 }}
          transition={{ type: "spring", stiffness: 250 }}
          className="flex items-center space-x-2"
        >
          <motion.img
            src="https://imgs.search.brave.com/goFBJATHx4MvXwo3J-o85GKe-gw7xtc-HQo1_4n8D5w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZW1w/bGF0ZS5jYW52YS5j/b20vRUFHSnk0dUI2/eFEvMS8wLzE2MDB3/LUE5QVJXcHpvM3hr/LmpwZw"
            alt="Wunder Logo"
            className="h-14 w-auto object-cover rounded-md shadow-sm"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight"
          >
            Wunder
          </motion.span>
        </motion.div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-10 text-[15px] font-semibold text-gray-800">
          {navItems.map((item, index) => (
            <motion.li
              key={index}
              whileHover={{ scale: 1.1, y: -3 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="cursor-pointer relative"
            >
              <a
                href={item.link}
                className="hover:text-[#83b000] transition-colors duration-300"
              >
                {item.title}
              </a>
              <motion.span
                className="absolute bottom-[-5px] left-0 h-[2px] bg-[#83b000] rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.li>
          ))}
        </ul>

        {/* Right: Button */}
        <Link to="/contactus">
          <motion.button
            whileHover={{
              scale: 1.07,
              backgroundColor: "#83b000",
              color: "#fff",
              boxShadow: "0px 6px 25px rgba(131,176,0,0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="hidden md:block bg-[#e9ffb2] text-gray-900 font-semibold px-6 py-2 rounded-lg transition duration-300 shadow-sm"
          >
            Contact Us
          </motion.button>
        </Link>

        {/* Mobile Menu Icon */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-gray-900"
          onClick={() => setMenuOpen(!menuOpen)}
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

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="md:hidden absolute top-16 left-0 w-full bg-white/95 backdrop-blur-xl shadow-xl border-t border-gray-200"
          >
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center space-y-6 py-6 text-[16px] font-semibold text-gray-800"
            >
              {navItems.map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.1, color: "#83b000" }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <a
                    href={item.link}
                    className="hover:text-[#83b000] transition-colors duration-300"
                  >
                    {item.title}
                  </a>
                </motion.li>
              ))}

              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#83b000",
                  color: "#fff",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="mt-4 bg-[#ddf88c] text-gray-900 font-semibold px-6 py-2 rounded-lg shadow-sm"
              >
                Get Started
              </motion.button>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
