import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
// Assuming these imports are correct based on your file structure
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

// --- Configuration ---
const ACCENT_COLOR = "text-orange-500";
const BG_COLOR = "#FBF8F0";

// --- Contact Information Data ---
const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Call Us",
    detail: "+91 8431263217",
    link: "tel:+918431263217",
  },
  {
    icon: Mail,
    label: "Email Us",
    detail: "Truevaluegroups1@gmail.com",
    link: "Truevaluegroups1@gmail.com",
  },
  {
    icon: MapPin,
    label: "Our Office",
    detail: "No./Flat No: 11203 Devasya House 4 Th Stage 2nd Phase Vijayanagara Mysuru Karnataka - 570017",
    link: "#", // Placeholder for map link
  },
];

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // Add your form submission logic here (e.g., API call)
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", phone: "", message: "" }); // Reset form
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_COLOR }}>
      {/* Navbar is fixed, placed here for overall layout structure */}
      <Navbar />

      <section
        id="contact"
        className="pt-32 pb-20 md:pt-40 md:pb-32" // Generous padding to clear fixed navbar
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* --- Header --- */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <h1
              className={`text-6xl md:text-8xl font-serif italic ${ACCENT_COLOR} drop-shadow-lg`}
            >
              Get In Touch
            </h1>
            <p className="mt-4 text-xl text-gray-700 max-w-2xl mx-auto">
              We're here to answer your questions and help you find your dream property.
            </p>
          </motion.header>

          {/* --- Main Grid: Contact Info & Form --- */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* 1. Contact Information Side Panel (2/5 width) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-1 p-8 rounded-3xl shadow-xl space-y-8 h-fit"
              style={{ backgroundColor: '#ffffff' }}
            >
              <h3 className="text-2xl font-bold text-gray-900 border-b pb-4 border-gray-200">
                Direct Contact
              </h3>
              {CONTACT_INFO.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <item.icon
                    size={28}
                    className={`${ACCENT_COLOR} flex-shrink-0 mt-1`}
                  />
                  <div>
                    <p className="text-sm font-semibold uppercase text-gray-500">
                      {item.label}
                    </p>
                    <a
                      href={item.link}
                      className="text-lg font-medium text-gray-800 hover:text-gray-900 transition"
                    >
                      {item.detail}
                    </a>
                  </div>
                </div>
              ))}

              <div className="pt-4">
                <p className="text-sm text-gray-600">
                  Business Hours: Mon - Sat, 9am - 6pm
                </p>
              </div>
            </motion.div>

            {/* 2. Contact Form (3/5 width) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-2 p-8 md:p-10 bg-white rounded-3xl shadow-xl"
            >
              <h3 className="text-3xl font-extrabold text-gray-900 mb-8">
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 bg-gray-50 text-gray-800"
                  />
                  
                  {/* Phone */}
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 bg-gray-50 text-gray-800"
                  />
                </div>

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 bg-gray-50 text-gray-800"
                />

                {/* Message */}
                <textarea
                  name="message"
                  placeholder="Your Message or Query regarding a property..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-200 bg-gray-50 text-gray-800 resize-none"
                ></textarea>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl shadow-lg text-white bg-gray-900 hover:bg-gray-700 transition duration-300"
                >
                  <Send size={20} className="mr-3" />
                  Submit Inquiry
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer is placed directly below the section */}
      <Footer />
    </div>
  );
};

export default ContactUs;