import React from "react";
import { Link } from "react-router-dom";
// import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-700 via-pink-600 to-purple-800 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center sm:text-left">

        {/* Brand / About */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Shop from Home</h2>
          <p className="text-purple-200 mt-3 text-sm md:text-base leading-relaxed">
            Your trusted partner for quality products delivered right to your doorstep across Pakistan.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-300 transition-colors text-sm md:text-base">Home</Link></li>
            <li><Link to="/products" className="hover:text-yellow-300 transition-colors text-sm md:text-base">Products</Link></li>
            <li><Link to="/about" className="hover:text-yellow-300 transition-colors text-sm md:text-base">About</Link></li>
            <li><Link to="/cart" className="hover:text-yellow-300 transition-colors text-sm md:text-base">Cart</Link></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Get in Touch</h3>
          <p className="text-purple-200 text-sm md:text-base">Email: support@shopfromhome.com</p>
          <div className="flex justify-center sm:justify-start gap-5 mt-4">
            {/* Example Socials */}
            {/* <a href="#" className="hover:text-yellow-300"><FaFacebookF size={20} /></a>
        <a href="#" className="hover:text-yellow-300"><FaTwitter size={20} /></a>
        <a href="#" className="hover:text-yellow-300"><FaInstagram size={20} /></a> */}
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center mt-10 border-t border-purple-500 pt-4 text-purple-200 text-xs md:text-sm">
        © {new Date().getFullYear()} Shop from Home. All rights reserved.
      </div>
    </footer>

  );
};

export default Footer;
