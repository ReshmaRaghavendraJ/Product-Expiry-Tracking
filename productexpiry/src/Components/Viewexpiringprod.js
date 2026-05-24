import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewexpiringprod() {
  const [weekslist, setWeekslist] = useState([]);
  const [selectedweeks, setSelectedweeks] = useState("");
  const [productslist, setProductlist] = useState([]);

  useEffect(() => {
    displayweeks();
  }, []);

  useEffect(() => {
    if (selectedweeks && selectedweeks !== "0") {
      getexpiringproducts();
    }
  }, [selectedweeks]);

  function displayweeks() {
    axios
      .get("http://localhost:8080/displayweeks")
      .then((res) => {
        setWeekslist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error loading weeks");
      });
  }

  function getexpiringproducts() {
    axios
      .get(`http://localhost:8080/getexpiringproducts/${selectedweeks}`)
      .then((res) => {
        setProductlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error loading products");
      });
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        View Expiring Products
      </h1>

      {/* Dropdown Card */}
      <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md mb-10">

        <label className="block font-medium mb-2">
          Select Number of Weeks
        </label>

        <select
          value={selectedweeks}
          onChange={(e) => setSelectedweeks(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
        >
          <option value="0">-- Choose Option --</option>
          {weekslist.map((item, index) => (
            <option key={index} value={item.weekid}>
              {item.noofweeks} Week
            </option>
          ))}
        </select>

      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {productslist.length > 0 ? (
          productslist.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >

              <img
                src={item.photo}
                alt="Product"
                className="w-full h-48 object-cover"
              />

              <div className="p-5 text-center space-y-2">

                <h2 className="text-xl font-semibold text-purple-700">
                  {item.productname}
                </h2>

                <p className="text-gray-600">
                  Company: {item.companyname}
                </p>

                <p className="text-red-600 font-semibold">
                  Expiry Date: {item.expirydate}
                </p>

                <p className="text-2xl font-bold text-green-600">
                  ₹ {item.price}
                </p>

              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 text-lg">
            No expiring products available
          </div>
        )}

      </div>

    </div>
  );
}