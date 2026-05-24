import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-gray-300 mt-1">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Smart Inventory
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Manage your stock efficiently with intelligent restocking,
            real-time tracking and better business decisions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-indigo-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/About" className="hover:text-indigo-400 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/Contact" className="hover:text-indigo-400 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/Login" className="hover:text-indigo-400 transition">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Connect With Us
          </h3>

          <div className="flex space-x-4 mb-4">
            <div className="h-10 w-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-indigo-600 transition cursor-pointer">
              🌐
            </div>
            <div className="h-10 w-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-indigo-600 transition cursor-pointer">
              📘
            </div>
            <div className="h-10 w-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-indigo-600 transition cursor-pointer">
              📸
            </div>
            <div className="h-10 w-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-indigo-600 transition cursor-pointer">
              🐦
            </div>
          </div>

          <p className="text-gray-400 text-sm">
            Email: support@smartinventory.com
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Smart Inventory. All rights reserved.
      </div>
    </footer>
  );
}