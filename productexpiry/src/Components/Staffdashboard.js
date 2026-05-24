import React, { useState } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import {
  Package,
  AlertTriangle,
  Tag,
  Receipt,
  User,
  LogOut,
  Menu,
} from "lucide-react";

export default function Staffdashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: "Add Products", path: "/Staffdashboard/AddProducts", icon: <Package size={18} /> },
    { name: "View Expiring Products", path: "/Staffdashboard/Viewexpiringprod", icon: <AlertTriangle size={18} /> },
    { name: "Best Deals", path: "/Staffdashboard/Bestdeals", icon: <Tag size={18} /> },
    { name: "Add Billed Info", path: "/Staffdashboard/AddBilledinfo", icon: <Receipt size={18} /> },
    { name: "Update Profile", path: "/Staffdashboard/Updateprofile", icon: <User size={18} /> },
  ];

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* 🔥 SIDEBAR */}
      <div
        className={`bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white flex flex-col transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-green-400">
          {!collapsed && <h2 className="text-lg font-bold">Staff Panel</h2>}
          <button onClick={() => setCollapsed(!collapsed)}>
            <Menu size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 p-3 space-y-2">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={index}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition duration-300
                ${
                  isActive
                    ? "bg-white text-green-700 font-semibold shadow-md"
                    : "hover:bg-green-500/40"
                }`}
              >
                {item.icon}
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </div>

        {/* Logout */}
        <div className="p-3 border-t border-green-400">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 bg-red-500 hover:bg-red-600 rounded-xl transition"
          >
            <LogOut size={18} />
            {!collapsed && "Logout"}
          </button>
        </div>
      </div>

      {/* 🔥 MAIN CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* Top Navbar */}
        <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-800">
              Welcome, Staff 👋
          </h1>
        </div>

        {/* Page Content */}
        <div className="p-6 overflow-auto">
          <Outlet />
        </div>

      </div>
    </div>
  );
}