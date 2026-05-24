import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function AddStaff() {
  const [name, setName] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [address, setAddress] = useState("");
  const [emailid, setEmailid] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState("");
  const [qualification, setQualification] = useState("");

  const Image = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPhoto(reader.result);
    };
  };

  function Registerstaff() {
    const obj = {
      name,
      qualification,
      phoneno,
      emailid,
      address,
      password,
      photo,
    };

    axios
      .post("http://localhost:8080/Registerstaff", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error registering staff");
      });
  }

  function clearAll() {
    setAddress("");
    setEmailid("");
    setQualification("");
    setName("");
    setPassword("");
    setPhoneno("");
    setPhoto("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        Register Staff
      </h1>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Name */}
          <div>
            <label className="block font-medium mb-2">Staff Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Qualification */}
          <div>
            <label className="block font-medium mb-2">Qualification</label>
            <input
              type="text"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium mb-2">Phone Number</label>
            <input
              type="text"
              value={phoneno}
              onChange={(e) => setPhoneno(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium mb-2">Email ID</label>
            <input
              type="email"
              value={emailid}
              onChange={(e) => setEmailid(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block font-medium mb-2">Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Password */}
          <div className="md:col-span-2">
            <label className="block font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

        </div>

        {/* Image Upload */}
        <div className="mt-6">
          <label className="block font-medium mb-2">Upload Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={Image}
            className="w-full border rounded-lg px-3 py-2 bg-gray-50"
          />
        </div>

        {/* Preview */}
        {photo && (
          <div className="mt-4 text-center">
            <img
              src={photo}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-lg mx-auto shadow"
            />
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-center gap-6 mt-8">
          <button
            onClick={Registerstaff}
            className="bg-indigo-600 text-white px-8 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>

          <button
            onClick={clearAll}
            className="bg-gray-500 text-white px-8 py-2 rounded-lg hover:bg-gray-600 transition"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}