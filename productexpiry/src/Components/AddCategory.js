import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function AddCategory() {
  const [category, setCategory] = useState("");
  const [photo, setPhoto] = useState("");

  const Image = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPhoto(reader.result); // store base64 string
    };
  };

  function addcategory() {
    const obj = { category, photo };

    axios
      .post("http://localhost:8080/addcategory", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error occurred");
      });
  }

  function clearAll() {
    setCategory("");
    setPhoto("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Title */}
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        Add Category
      </h1>

      {/* Card */}
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <div className="space-y-6">

          {/* Category Name */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Category Name
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Enter category name"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Upload Image */}
          <div>
            <label className="block font-medium text-gray-700 mb-2">
              Upload Photo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={Image}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>

          {/* Preview */}
          {photo && (
            <div className="text-center">
              <img
                src={photo}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-lg mx-auto shadow"
              />
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-between gap-4 pt-4">
            <button
              onClick={addcategory}
              className="w-1/2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
            >
              Submit
            </button>

            <button
              onClick={clearAll}
              className="w-1/2 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition duration-300"
            >
              Cancel
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}