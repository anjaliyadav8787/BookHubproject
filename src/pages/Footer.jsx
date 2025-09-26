import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">MyStore</h2>
          <p className="text-sm sm:text-base leading-relaxed">
            Your one-stop shop for books, gadgets, and essentials. We deliver
            quality products with trust and care.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm sm:text-base">
            <li><a href="#" className="hover:text-red-500 transition">Home</a></li>
            <li><a href="#" className="hover:text-red-500 transition">About</a></li>
            <li><a href="#" className="hover:text-red-500 transition">Shop</a></li>
            <li><a href="#" className="hover:text-red-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-white mb-4">Services</h2>
          <ul className="space-y-2 text-sm sm:text-base">
            <li><a href="#" className="hover:text-red-500 transition">Free Shipping</a></li>
            <li><a href="#" className="hover:text-red-500 transition">Secure Payment</a></li>
            <li><a href="#" className="hover:text-red-500 transition">24/7 Support</a></li>
            <li><a href="#" className="hover:text-red-500 transition">Return Policy</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-white mb-4">Contact Us</h2>
          <ul className="space-y-2 text-sm sm:text-base">
            <li>📍 Lucknow, India</li>
            <li>📧 anjaliyaduvanshi@gmail.com</li>
            <li>📞 +91 8303837622</li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-xs sm:text-sm text-gray-400">
        © {new Date().getFullYear()} MyStore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
