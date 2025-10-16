import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

// Define your navigation links with their corresponding 'href' values
const NAV_LINKS = [
  { name: "HOME", href: "/" },
  { name: "ABOUT US", href: "/About" },
  { name: "PROJECTS", href: "/project" },
  { name: "SERVICES", href: "/services" },
  // { name: "NEWSLETTER", href: "#newsletter" },
  { name: "CONTACT", href: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // when user scrolls 50px down
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Function to close the menu and optionally navigate (if using hash links)
  const handleLinkClick = (href) => {
    setMenuOpen(false);
    // Note: If you're using React Router, you'd use a navigation hook here.
    // For simple hash links, the <a> tag will handle navigation.
  };

  return (
    <>
      {/* Navbar with Scroll Effect */}
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-6 left-1/2 -translate-x-1/2 w-[90%] z-50
          rounded-full border px-6 md:px-10 py-3 
          flex items-center justify-between transition-all duration-500 
          shadow-[0_4px_30px_rgba(0,0,0,0.2)]
          ${scrolled 
            ? "bg-[#FBF8F0] border-gray-300 text-black" 
            : "bg-gray-500/80 border-gray-300/40 text-black"
          }`}
      >
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <img
            src="https://imgs.search.brave.com/NCQ_XGFnTeC1VsyNl-NZ-8fnUuN-tcVEhFzWp1P22KI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzcxL2Iz/L2U0LzcxYjNlNDE1/OTg5MmJiMzE5Mjky/YWIzYjc2OTAwOTMw/LmpwZw"
            alt="JR Logo"
            className="w-10 h-10 object-contain rounded-2xl"
          />
          <span
            className={`text-lg md:text-xl font-semibold tracking-wide transition-colors ${
              scrolled ? "text-black" : "text-white"
            }`}
          >
           TrueValue
          </span>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          {/* This is already a link and it's using the hash link for contact */}
          <a
            href="/contact"
            className={`hidden md:block transition-colors ${
              scrolled ? "text-black/80 hover:text-black" : "text-white/90 hover:text-white"
            }`}
          >
            CONTACT&nbsp;US
          </a>

          {/* Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 
              ${scrolled 
                ? "border-black/40 text-black hover:bg-black/10" 
                : "border-white/30 text-white/90 hover:bg-white/20"
              }`}
          >
            <Menu size={18} />
            <span className="text-sm font-medium tracking-wide">MENU</span>
          </button>
        </div>
      </motion.nav>

      {/* Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-gray-900 z-[60] flex flex-col justify-center items-center text-white"
          >
            {/* Close Button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-8 right-10 text-white/80 hover:text-white transition"
            >
              <X size={32} />
            </button>

            {/* Links - Now mapped with href */}
            <motion.ul
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="space-y-6 text-3xl md:text-5xl text-center font-light tracking-wide"
            >
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  {/* Anchor tag with href and click handler */}
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className="hover:text-gray-300 cursor-pointer transition-colors block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </motion.ul>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center mt-12 space-y-3 text-sm text-gray-400"
            >
              <p>
                Contact Us: <span className="underline cursor-pointer">Truevaluegroups1@gmail.com</span>
              </p>
              <p>Call: +91 8431263217</p>
              <p>WhatsApp: +91 8431263217</p>
              {/* <p>
                Download <span className="underline cursor-pointer">BROCHURE</span>
              </p> */}

              <div className="flex justify-center space-x-6 mt-4 text-xl">
                <i className="fa-brands fa-facebook"></i>
                <i className="fa-brands fa-instagram"></i>
                <i className="fa-brands fa-linkedin"></i>
                <i className="fa-brands fa-youtube"></i>
                <i className="fa-brands fa-twitter"></i>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;