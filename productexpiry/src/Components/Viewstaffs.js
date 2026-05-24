import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewstaffs() {
  const [stafflist, setStafflist] = useState([]);

  useEffect(() => {
    displaystaffs();
  }, []);

  function displaystaffs() {
    axios
      .get("http://localhost:8080/displaystaffs")
      .then((res) => {
        setStafflist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error loading staffs");
      });
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        List of Staffs
      </h1>

      {stafflist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {stafflist.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >

              {/* Staff Photo */}
              <div className="flex justify-center mt-6">
                <img
                  src={item.photo}
                  alt="Staff"
                  className="w-32 h-32 object-cover rounded-full border-4 border-indigo-500 shadow-md"
                />
              </div>

              {/* Staff Details */}
              <div className="p-6 text-center space-y-2">

                <h2 className="text-xl font-semibold text-purple-700">
                  {item.name}
                </h2>

                <p className="text-gray-600">
                  📧 {item.emailid}
                </p>

                <p className="text-gray-600">
                  📍 {item.address}
                </p>

                <p className="text-gray-600">
                  📞 {item.phoneno}
                </p>

              </div>

            </div>
          ))}

        </div>
      ) : (
        <div className="text-center text-gray-500 text-lg">
          No staff members available
        </div>
      )}

    </div>
  );
}