import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewexpiringproducts() {
  const [weekslist, setWeekslist] = useState([]);
  const [selectedweeks, setSelectedweeks] = useState("");
  const [productslist, setProductlist] = useState([]);
  const [showDiscountInput, setShowDiscountInput] = useState({});
  const [discount, setDiscounts] = useState({});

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
        setShowDiscountInput({});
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
        setShowDiscountInput({});
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error loading products");
      });
  }

  function toggleDiscountInput(productid) {
    setShowDiscountInput((prev) => ({
      ...prev,
      [productid]: !prev[productid],
    }));
  }

  function handleDiscountChange(productid, value) {
    setDiscounts((prev) => ({
      ...prev,
      [productid]: value,
    }));
  }

  function adddiscounts(productid) {
    const obj = { discount: discount[productid] };

    axios
      .put(`http://localhost:8080/adddiscounts/${productid}`, obj)
      .then((res) => {
        toast.success(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error updating discount");
      });
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        View Expiring Products
      </h1>

      {/* Dropdown Section */}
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
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 p-4"
            >

              <img
                src={item.photo}
                alt="Product"
                className="w-full h-48 object-cover rounded-lg"
              />

              <div className="text-center mt-4 space-y-2">

                <h2 className="text-xl font-semibold text-purple-700">
                  {item.productname}
                </h2>

                <p className="text-gray-600">
                  Company: {item.companyname}
                </p>

                <p className="text-red-600 font-medium">
                  Expiry: {item.expirydate}
                </p>

                <p className="text-2xl font-bold text-green-600">
                  ₹ {item.price}
                </p>

              </div>

              {/* Discount Button */}
              <div className="flex justify-center mt-4">
                <button
                  className={`px-4 py-1 rounded-lg text-white text-sm transition ${
                    discount[item.productid]
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                  onClick={() => {
                    if (showDiscountInput[item.productid]) {
                      adddiscounts(item.productid);
                    }
                    toggleDiscountInput(item.productid);
                  }}
                >
                  {discount[item.productid] ? "UPDATE OFFER" : "OFFER"}
                </button>
              </div>

              {/* Discount Input */}
              {showDiscountInput[item.productid] && (
                <div className="mt-4">
                  <label className="block text-sm font-medium mb-1">
                    Enter Discount (%)
                  </label>
                  <input
                    type="text"
                    value={discount[item.productid] || ""}
                    onChange={(e) =>
                      handleDiscountChange(
                        item.productid,
                        e.target.value
                      )
                    }
                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
              )}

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