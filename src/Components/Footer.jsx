import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";

// --- Define Colors to match the Leadership Timeline ---
const BACKGROUND_COLOR_GOLD = "#FBF8F0";
const PRIMARY_TEXT_COLOR = "#333333";
const ACCENT_COLOR_BROWN = "#7D5A4C";
const SECONDARY_TEXT_COLOR = "#666666";
const HIGHLIGHT_COLOR_LIGHT = "#E0CCB8"; // For borders

// --- Reusable Link Component ---
const FooterLink = ({ href, children }) => (
  <li>
    <a
      href={href}
      style={{ color: SECONDARY_TEXT_COLOR }}
      className="hover:underline transition-colors duration-300"
    >
      {children}
    </a>
  </li>
);

// --- Main Footer Component ---
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: BACKGROUND_COLOR_GOLD }}>
      <div
        className="max-w-7xl mx-auto px-6 py-16"
        style={{ borderTop: `1px solid ${HIGHLIGHT_COLOR_LIGHT}` }}
      >
        {/* --- Top Section: Links and Newsletter --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Branding & Mission */}
          <div className="lg:col-span-1">
            <h2
              className="text-2xl font-bold font-serif mb-4"
              style={{ color: PRIMARY_TEXT_COLOR }}
            >
             TrueValue
            </h2>
            <p
              style={{ color: SECONDARY_TEXT_COLOR }}
              className="leading-relaxed"
            >
              No./Flat No.: 11203
              Devasya House
              4 Th Stage 2nd Phase
              Vijayanagara Mysuru
              Karnataka - 570017<br/>
              Phone: +91 8431263217
              Email:Truevaluegroups1@gmail.com
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3
              className="text-lg font-semibold uppercase tracking-wider mb-4"
              style={{ color: ACCENT_COLOR_BROWN }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              <FooterLink href="#">Home</FooterLink>
              <FooterLink href="/About">About Us</FooterLink>
              <FooterLink href="/project">project</FooterLink>
              <FooterLink href="/contact">Contact</FooterLink>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h3
              className="text-lg font-semibold uppercase tracking-wider mb-4"
              style={{ color: ACCENT_COLOR_BROWN }}
            >
              Legal
            </h3>
            <ul className="space-y-3">
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms of Service</FooterLink>
              <FooterLink href="#">Cookie Policy</FooterLink>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div>
            <h3
              className="text-lg font-semibold uppercase tracking-wider mb-4"
              style={{ color: ACCENT_COLOR_BROWN }}
            >
              Stay Connected
            </h3>
            <p style={{ color: SECONDARY_TEXT_COLOR }} className="mb-4">
              Subscribe to our newsletter for the latest updates.
            </p>
            <form className="flex items-center">
              <input
                type="email"
                placeholder="your.email@example.com"
                className="w-full px-4 py-2 text-gray-900 bg-white border rounded-l-md focus:outline-none focus:ring-2"
                style={{
                  borderColor: HIGHLIGHT_COLOR_LIGHT,
                  "--tw-ring-color": ACCENT_COLOR_BROWN,
                }}
                required
              />
              <button
                type="submit"
                style={{
                  backgroundColor: ACCENT_COLOR_BROWN,
                  color: BACKGROUND_COLOR_GOLD,
                }}
                className="hover:opacity-90 px-4 py-2 rounded-r-md transition-opacity duration-300"
                aria-label="Subscribe to newsletter"
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* --- Bottom Section: Copyright & Socials --- */}
        <div
          className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between"
          style={{ borderTop: `1px solid ${HIGHLIGHT_COLOR_LIGHT}` }}
        >
          <p
            style={{ color: SECONDARY_TEXT_COLOR }}
            className="text-sm text-center md:text-left mb-4 md:mb-0"
          >
            &copy; {currentYear} Your Brand. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-5">
            <a
              href="#"
              style={{ color: ACCENT_COLOR_BROWN }}
              className="hover:opacity-80 transition-opacity duration-300"
              aria-label="Twitter"
            >
              <Twitter size={22} />
            </a>
            <a
              href="#"
              style={{ color: ACCENT_COLOR_BROWN }}
              className="hover:opacity-80 transition-opacity duration-300"
              aria-label="Facebook"
            >
              <Facebook size={22} />
            </a>
            <a
              href="#"
              style={{ color: ACCENT_COLOR_BROWN }}
              className="hover:opacity-80 transition-opacity duration-300"
              aria-label="Instagram"
            >
              <Instagram size={22} />
            </a>
            <a
              href="#"
              style={{ color: ACCENT_COLOR_BROWN }}
              className="hover:opacity-80 transition-opacity duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
