import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Bestdeals() {
  const [offerprodlist, setOfferprodlist] = useState([]);

  useEffect(() => {
    displayofferproducts();
  }, []);

  function displayofferproducts() {
    axios
      .get("http://localhost:8080/displayofferproducts")
      .then((res) => {
        setOfferprodlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching offers");
      });
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-green-600 flex justify-center items-center gap-4">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSySiFKb2TXagm7fozKF74N8HCYLZaQyradQQ&s"
            alt="offer"
            className="w-12"
          />
          Products OFFERS !!!
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSySiFKb2TXagm7fozKF74N8HCYLZaQyradQQ&s"
            alt="offer"
            className="w-12"
          />
        </h1>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {offerprodlist.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2 overflow-hidden"
          >

            {/* Product Image */}
            <div className="relative">
              <img
                src={item.photo}
                alt={item.productname}
                className="w-full h-48 object-cover"
              />

              {/* Discount Badge */}
              <span className="absolute top-3 right-3 bg-red-600 text-white text-sm px-3 py-1 rounded-full shadow">
                {item.discount}% OFF
              </span>
            </div>

            {/* Product Details */}
            <div className="p-5 text-center">

              <h3 className="text-lg font-semibold mb-1">
                {item.productname}
              </h3>

              <p className="text-gray-500 text-sm mb-3">
                {item.companyname}
              </p>

              <p className="text-2xl font-bold text-green-600">
                ₹ {item.price}/-
              </p>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}