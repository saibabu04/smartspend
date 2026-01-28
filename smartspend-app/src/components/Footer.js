import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-6 text-center bg-gray-100 mt-10">
      <p className="text-gray-700">© 2025 SmartSpend. All rights reserved.</p>

      <div className="socials mt-3 flex justify-center gap-6 text-green-700 font-medium">
        <Link to="/about" className="hover:underline">
          About
        </Link>
        
        <Link to="/contact" className="hover:underline">
          Contact
        </Link>
        
        <Link to="/privacy" className="hover:underline">
          Privacy
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
