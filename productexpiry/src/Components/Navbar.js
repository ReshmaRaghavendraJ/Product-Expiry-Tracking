import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Login", path: "/Login" },
    { name: "About", path: "/About" },
    { name: "Contact", path: "/Contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-amber-500 to-pink-500 shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="text-white text-xl font-bold">
           Product Inventory Management
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item, index) => {
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={index}
                  to={item.path}
                  className={`text-white transition duration-300 pb-1
                    ${
                      isActive
                        ? "border-b-2 border-white font-semibold"
                        : "hover:text-gray-200"
                    }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Button */}
          <div className="md:hidden text-white text-xl">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-indigo-700 px-6 py-4 space-y-4">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-white hover:text-gray-200"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}