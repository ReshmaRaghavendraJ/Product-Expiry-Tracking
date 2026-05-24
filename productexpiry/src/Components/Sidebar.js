import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaSignInAlt, FaInfoCircle, FaEnvelope } from "react-icons/fa";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "Login", path: "/Login", icon: <FaSignInAlt /> },
    { name: "About", path: "/About", icon: <FaInfoCircle /> },
    { name: "Contact", path: "/Contact", icon: <FaEnvelope /> },
  ];

  return (
    <div className="h-screen w-64 bg-gradient-to-b from-indigo-600 to-blue-600 text-white shadow-lg fixed">
      
      {/* Logo / Title */}
      <div className="text-2xl font-bold text-center py-6 border-b border-indigo-400">
        My Store
      </div>

      {/* Menu */}
      <nav className="mt-6">
        <ul className="space-y-2 px-4">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;

            return (
              <li key={index}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition duration-300 
                  ${
                    isActive
                      ? "bg-white text-indigo-600 font-semibold shadow-md"
                      : "hover:bg-indigo-500"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="absolute bottom-4 w-full text-center text-sm text-indigo-200">
        © 2026 Inventory System
      </div>
    </div>
  );
}