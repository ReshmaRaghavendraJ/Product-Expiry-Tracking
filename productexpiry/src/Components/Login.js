import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function Login() {
  const [password, setPassword] = useState("");
  const [user, setUser] = useState("");
  const [emailid, setEmailid] = useState("");
  const navigate = useNavigate();

  const users = ["Admin", "Staff"];

  function clearAll() {
    setPassword("");
    setEmailid("");
    setUser("");
  }

  function handlelogincheck() {
    if (!user || !emailid || !password) {
      toast.error("Please fill all fields");
      return;
    }

    if (user === "Admin") {
      axios
        .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem("usrid", res.data.adminid);
          navigate("/Admindashboard");
        })
        .catch((err) => {
          toast.error(err.response?.data || "Login failed");
        });
    }

    if (user === "Staff") {
      axios
        .get(`http://localhost:8080/stafflogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem("usrid", res.data.staffid);
          navigate("/Staffdashboard");
        })
        .catch((err) => {
          toast.error(err.response?.data || "Login failed");
        });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl overflow-hidden max-w-4xl w-full grid md:grid-cols-2">

        {/* Left Branding Section */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-r from-emerald-400 to-cyan-400 text-white p-10">
          <h1 className="text-4xl font-bold mb-4">Welcome Back 👋</h1>
          <p className="text-lg text-indigo-100 text-center">
            Login to manage your dashboard and control your system efficiently.
          </p>
        </div>

        {/* Right Login Form */}
        <div className="p-8 md:p-12">

          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Login Account
          </h2>

          <div className="space-y-6">

            {/* User Type */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select User Type
              </label>
              <select
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              >
                <option value="">-- Choose Option --</option>
                {users.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email ID
              </label>
              <input
                type="email"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handlelogincheck}
                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
              >
                Login
              </button>

              <button
                onClick={clearAll}
                className="w-full bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-400 transition duration-300"
              >
                Clear
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}