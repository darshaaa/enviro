// src/components/ContactUsForm.jsx
import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Router/Navbar";
import Footer from "./Footer";

const ContactUsForm = () => {
  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16 px-6 md:px-16 my-16"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Get in <span className="text-[#8CC63F]">Touch</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Have questions or want to discuss your property investment? Fill out
          the form below and our team will get back to you quickly.
        </p>
      </motion.div>

      {/* Form + Image Section */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-10 px-6 md:px-16 mb-24">
        
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl p-10 w-full lg:w-1/2"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center hover:text-[#8CC63F] transition-colors duration-300">
            Send us a Message
          </h2>
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#8CC63F] transition duration-200"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#8CC63F] transition duration-200"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#8CC63F] transition duration-200"
            />
            <textarea
              placeholder="Your Message"
              className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#8CC63F] transition duration-200 resize-none"
              rows={5}
            ></textarea>
            <button
              type="submit"
              className="w-full bg-[#8CC63F] text-white py-4 rounded-xl font-semibold shadow-md hover:bg-[#7AB82F] transition-all duration-300"
            >
              Submit
            </button>
          </form>
        </motion.div>

        {/* Image
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2"
        >
          <img
            src={contactImg}
            alt="Contact Us"
            className="w-full h-auto rounded-3xl shadow-2xl object-cover"
          />
        </motion.div> */}
      </div>

      <Footer />
    </div>
  );
};

export default ContactUsForm;
