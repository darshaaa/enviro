import React from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#F4F5EB] text-gray-700 py-12 px-6 border-t border-gray-200">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12"
      >
        {/* --- Column 1: Brand Info --- */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Dream<span className="text-[#8CC63F]">Estates</span>
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Your trusted partner in finding luxurious, modern, and family-friendly properties across the world.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-2 border border-gray-300 rounded-full hover:bg-[#8CC63F] hover:text-white transition"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* --- Column 2: Quick Links --- */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["Home", "About Us", "Projects", "Contact", "Blog"].map((link, index) => (
              <motion.li
                key={index}
                whileHover={{ x: 5, color: "#8CC63F" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href="#" className="hover:text-[#8CC63F] transition">{link}</a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* --- Column 3: Contact Info --- */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-[#8CC63F]" />
              <span>Downtown Avenue, Dubai, UAE</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-[#8CC63F]" />
              <span>+971 456 7890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-[#8CC63F]" />
              <span>info@dreamestates.com</span>
            </li>
          </ul>
        </div>
      </motion.div>

      {/* --- Bottom Bar --- */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="border-t border-gray-300 mt-12 pt-6 text-center text-sm text-gray-600"
      >
        © {new Date().getFullYear()}{" "}
        <span className="text-[#8CC63F] font-semibold">DreamEstates</span>. All rights reserved.
      </motion.div>
    </footer>
  );
};

export default Footer;
