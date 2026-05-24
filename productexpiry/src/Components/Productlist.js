import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Admindashboard from "./Admindashboard";

export default function Productlist() {
  const { categoryid } = useParams();
  const [prodlist, setProdlist] = useState([]);

  useEffect(() => {
    if (categoryid) {
      getprod(categoryid);
    }
  }, [categoryid]);

  function getprod(categoryid) {
    axios
      .get(`http://localhost:8080/getprod/${categoryid}`)
      .then((res) => {
        setProdlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching products");
      });
  }

  return (
    <>
      <Admindashboard />

      <div className="min-h-screen bg-gray-100 py-10 px-6">

        {/* Products Grid */}
        {prodlist.length > 0 ? (
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {prodlist.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2 overflow-hidden"
              >

                {/* Product Image */}
                <img
                  src={item.photo}
                  alt={item.productname}
                  className="w-full h-56 object-cover"
                />

                {/* Product Details */}
                <div className="p-5 space-y-2">

                  <h3 className="text-lg font-semibold">
                    {item.productname}
                  </h3>

                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Company:</span> {item.companyname}
                  </p>

                  <p className="text-sm text-gray-600 line-clamp-2">
                    <span className="font-medium">Description:</span> {item.descripion}
                  </p>

                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Quantity:</span> {item.quantity}
                  </p>

                  <p className="text-xl font-bold text-red-600 pt-2">
                    ₹ {item.price}
                  </p>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="flex justify-center items-center h-[60vh]">
            <h3 className="text-gray-500 text-xl">
              No Products Available
            </h3>
          </div>
        )}

      </div>
    </>
  );
}