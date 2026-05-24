import React, { useState } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  Tag,
  AlertTriangle,
  LogOut,
  Menu,
} from "lucide-react";

export default function Admindashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: "Add Category", path: "/Admindashboard/AddCategory", icon: <LayoutDashboard size={18} /> },
    { name: "View Category", path: "/Admindashboard/ViewCategory", icon: <Package size={18} /> },
    { name: "Add Staff", path: "/Admindashboard/AddStaff", icon: <Users size={18} /> },
    { name: "View Staffs", path: "/Admindashboard/Viewstaffs", icon: <Users size={18} /> },
    { name: "Expiring Products", path: "/Admindashboard/Viewexpiringproducts", icon: <AlertTriangle size={18} /> },
    { name: "Offer Products", path: "/Admindashboard/Productoffers", icon: <Tag size={18} /> },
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
        <div className="flex items-center justify-between px-4 py-5 border-b border-indigo-400">
          {!collapsed && <h2 className="text-lg font-bold">Admin Panel</h2>}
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
                    ? "bg-white text-indigo-700 font-semibold shadow-md"
                    : "hover:bg-white/20"
                }`}
              >
                {item.icon}
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </div>

        {/* Logout */}
        <div className="p-3 border-t border-indigo-400">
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
          Welcome, Admin 👋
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