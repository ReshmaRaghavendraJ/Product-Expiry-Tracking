import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function Salesdetails() {
  const [showTextbox, setshowTextbox] = useState(false);
  const [prodlist, setProdlist] = useState({});
  const [productid, setProductid] = useState("");
  const [hideTextbox, sethideTextbox] = useState(false);
  const [qty, setQty] = useState("");
  const [showQty, setshowQty] = useState(false);
  const [total, setTotal] = useState("");

  function handleproducts() {
    setshowTextbox(true);
  }

  function handleqty() {
    setshowQty(true);
  }

  function getproducts(productid) {
    axios
      .get(`http://localhost:8080/getproducts/${productid}`)
      .then((res) => {
        setProdlist(res.data);
        sethideTextbox(true);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching product");
      });
  }

  function calculateTotal() {
    if (!qty || !prodlist.price) return;
    const result = parseFloat(qty) * parseFloat(prodlist.price);
    setTotal(result.toFixed(2));
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      {/* Title */}
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        Sale Information
      </h1>

      {/* Add Product Button */}
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-md">

        <button
          onClick={handleproducts}
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Add +
        </button>

        {/* Product ID Input */}
        {showTextbox && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 items-start sm:items-end">

            <div className="flex-1">
              <label className="block font-medium mb-2">
                Enter Product ID
              </label>
              <input
                type="text"
                value={productid}
                onChange={(e) => setProductid(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              onClick={() => getproducts(productid)}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Display
            </button>

          </div>
        )}
      </div>

      {/* Product Table */}
      {hideTextbox && (
        <div className="max-w-6xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg">

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">

              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="py-3 px-4 text-left">Product ID</th>
                  <th className="py-3 px-4 text-left">Product Name</th>
                  <th className="py-3 px-4 text-left">Company</th>
                  <th className="py-3 px-4 text-left">Price</th>
                  <th className="py-3 px-4 text-left">Expiry Date</th>
                  <th className="py-3 px-4 text-left">Quantity</th>
                  <th className="py-3 px-4 text-left">Total</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b hover:bg-gray-50">

                  <td className="py-3 px-4">{prodlist.productid}</td>
                  <td className="py-3 px-4">{prodlist.productname}</td>
                  <td className="py-3 px-4">{prodlist.companyname}</td>
                  <td className="py-3 px-4 text-red-600 font-semibold">
                    ₹ {prodlist.price}
                  </td>
                  <td className="py-3 px-4">{prodlist.expirydate}</td>

                  {/* Quantity Column */}
                  <td className="py-3 px-4">
                    {!showQty ? (
                      <button
                        onClick={handleqty}
                        className="bg-yellow-500 text-white px-4 py-1 rounded-md hover:bg-yellow-600 transition"
                      >
                        Enter Qty
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={qty}
                          onChange={(e) => setQty(e.target.value)}
                          className="w-24 border rounded px-2 py-1"
                        />
                        <button
                          onClick={calculateTotal}
                          className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 transition"
                        >
                          Calculate
                        </button>
                      </div>
                    )}
                  </td>

                  {/* Total Column */}
                  <td className="py-3 px-4 font-bold text-green-600">
                    {total && `₹ ${total}`}
                  </td>

                </tr>
              </tbody>

            </table>
          </div>

        </div>
      )}
    </div>
  );
}