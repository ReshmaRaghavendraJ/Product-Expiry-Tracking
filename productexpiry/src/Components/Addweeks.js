import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function Addweeks() {
  const [noofweeks, setNoofweeks] = useState("");
  const [noofdays, setNoofdays] = useState("");
  const [weekslist, setWeekslist] = useState([]);
  const [hideweeks, setHideweeks] = useState(false);

  function addnoofweeks() {
    const obj = { noofweeks, noofdays };

    axios
      .post("http://localhost:8080/addnoofweeks", obj)
      .then((res) => {
        toast.success(res.data);
        setHideweeks(false);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error adding weeks");
      });
  }

  function clearAll() {
    setNoofdays("");
    setNoofweeks("");
  }

  function displayweeks() {
    axios
      .get("http://localhost:8080/displayweeks")
      .then((res) => {
        setWeekslist(res.data);
        setHideweeks(true);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching weeks");
      });
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Title */}
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        Add Weeks
      </h1>

      {/* Form Card */}
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <div className="space-y-6">

          {/* No of Weeks */}
          <div>
            <label className="block font-medium mb-2">
              Enter No of Weeks
            </label>
            <input
              type="text"
              value={noofweeks}
              onChange={(e) => setNoofweeks(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* No of Days */}
          <div>
            <label className="block font-medium mb-2">
              Enter No of Days
            </label>
            <input
              type="text"
              value={noofdays}
              onChange={(e) => setNoofdays(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={addnoofweeks}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Submit
            </button>

            <button
              onClick={clearAll}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition"
            >
              Cancel
            </button>

            <button
              onClick={displayweeks}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Display
            </button>
          </div>

        </div>
      </div>

      {/* Display Table */}
      {hideweeks && (
        <div className="max-w-4xl mx-auto mt-12 bg-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-semibold text-center text-indigo-700 mb-6">
            No of Weeks
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200">

              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="py-3 px-4 text-left">Week ID</th>
                  <th className="py-3 px-4 text-left">No of Weeks</th>
                  <th className="py-3 px-4 text-left">No of Days</th>
                </tr>
              </thead>

              <tbody>
                {weekslist.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-100 transition"
                  >
                    <td className="py-3 px-4">{item.weekid}</td>
                    <td className="py-3 px-4">{item.noofweeks}</td>
                    <td className="py-3 px-4">{item.noofdays}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>
      )}
    </div>
  );
}