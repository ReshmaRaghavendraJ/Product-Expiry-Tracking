import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ViewCategory() {
  const [categorylist, setCategorylist] = useState([]);
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState({
    categoryid: "",
    category: "",
    photo: "",
  });

  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    getallcategory();
  }, []);

  function getallcategory() {
    axios
      .get("http://localhost:8080/getallcategory")
      .then((res) => setCategorylist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  function handlenavigate(categoryid) {
    navigate(`/Admindashboard/Productlist/${categoryid}`);
  }

  function deletecategory(categoryid) {
    axios
      .delete(`http://localhost:8080/deletecategory/${categoryid}`)
      .then((res) => {
        toast.success(res.data);
        getallcategory();
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function getcategory(categoryid) {
    axios
      .get(`http://localhost:8080/getcategory/${categoryid}`)
      .then((res) => {
        setSelectedCategory({
          categoryid: res.data.categoryid,
          category: res.data.category,
          photo: res.data.photo,
        });
        setPhoto(res.data.photo);
        setShow(true);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function updatecategory() {
    const updatedData = {
      category: selectedCategory.category,
      photo: photo,
    };

    axios
      .put(
        `http://localhost:8080/updatecategory/${selectedCategory.categoryid}`,
        updatedData
      )
      .then(() => {
        toast.success("Category updated successfully!");
        getallcategory();
        setShow(false);
      })
      .catch((err) => toast.error(err.response?.data));
  }

  const Image = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => setPhoto(reader.result);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        List of Categories
      </h1>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {categorylist.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition relative"
          >

            {/* Clickable Card */}
            <div onClick={() => handlenavigate(item.categoryid)} className="cursor-pointer">
              <img
                src={item.photo}
                alt="Category"
                className="w-full h-48 object-cover"
              />

              <div className="p-4 text-center">
                <h2 className="text-xl font-semibold text-purple-700">
                  {item.category}
                </h2>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-6 pb-4">

              <button
                onClick={() => deletecategory(item.categoryid)}
                className="text-red-600 hover:text-red-800 text-lg"
              >
                🗑
              </button>

              <button
                onClick={() => getcategory(item.categoryid)}
                className="text-blue-600 hover:text-blue-800 text-lg"
              >
                ✏
              </button>

            </div>
          </div>
        ))}

      </div>

      {/* Modal */}
      {show && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">

            <h2 className="text-xl font-bold text-indigo-700 mb-6 text-center">
              Update Category
            </h2>

            <div className="space-y-4">

              <div>
                <label className="block font-medium mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  value={selectedCategory.category}
                  onChange={(e) =>
                    setSelectedCategory({
                      ...selectedCategory,
                      category: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Upload Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={Image}
                  className="w-full border rounded-lg px-3 py-2 bg-gray-50"
                />
              </div>

              {photo && (
                <div className="flex justify-center mt-3">
                  <img
                    src={photo}
                    alt="Preview"
                    className="w-24 h-24 object-cover rounded-lg shadow"
                  />
                </div>
              )}

            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => setShow(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
              >
                Close
              </button>

              <button
                onClick={updatecategory}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
              >
                Save
              </button>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}