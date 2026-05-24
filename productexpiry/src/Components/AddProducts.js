import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function AddProducts() {
  const [categorylist, setCategorylist] = useState([]);
  const [productname, setProductname] = useState("");
  const [descripion, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [companyname, setCompanyname] = useState("");
  const [photo, setPhoto] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [selectedcategory, setSelectedcategory] = useState("");
  const [expirydate, setExpirydate] = useState("");
  const [productid, setProductid] = useState("");

  useEffect(() => {
    getallcategory();
  }, []);

  const Image = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPhoto(reader.result);
    };
  };

  function getallcategory() {
    axios
      .get("http://localhost:8080/getallcategory")
      .then((res) => {
        setCategorylist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error loading categories");
      });
  }

  function addproducts() {
    const obj = {
      selectedcategory,
      productname,
      descripion,
      companyname,
      quantity,
      price,
      ingredients,
      expirydate,
      photo,
    };

    axios
      .post(`http://localhost:8080/addproducts/${selectedcategory}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error adding product");
      });
  }

  function getproductsbyname(name) {
    axios
      .get(`http://localhost:8080/getproductsbyname/${name}`)
      .then((res) => {
        if (res.data) {
          setProductid(res.data.productid || "");
          setCompanyname(res.data.companyname || "");
          setDescription(res.data.descripion || "");
          setPhoto(res.data.photo || "");
          setPrice(res.data.price || "");
          setProductname(res.data.productname || "");
          setQuantity(res.data.quantity || "");
          setSelectedcategory(res.data.categoryid || "");
          setIngredients(res.data.ingredients || "");
          setExpirydate(res.data.expirydate || "");
        } else {
          toast.warning("Product not found");
        }
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching product");
      });
  }

  function handleAssign(e) {
    const name = e.target.value;
    setProductname(name);

    if (name.trim() !== "") {
      getproductsbyname(name);
    }
  }

  function updatestocks(id) {
    const obj = { quantity, price, expirydate };

    axios
      .put(`http://localhost:8080/updatestocks/${id}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error updating stock");
      });
  }

  function clearAll() {
    setDescription("");
    setCompanyname("");
    setPhoto("");
    setPrice("");
    setProductname("");
    setQuantity("");
    setSelectedcategory("");
    setExpirydate("");
    setIngredients("");
    setProductid("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        Add / Update Products
      </h1>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Category */}
          <div>
            <label className="block font-medium mb-2">Select Category</label>
            <select
              value={selectedcategory}
              onChange={(e) => setSelectedcategory(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">-- Choose Option --</option>
              {categorylist.map((item, index) => (
                <option key={index} value={item.categoryid}>
                  {item.categoryid} - {item.category}
                </option>
              ))}
            </select>
          </div>

          {/* Product Name */}
          <div>
            <label className="block font-medium mb-2">Product Name</label>
            <input
              type="text"
              value={productname}
              onChange={handleAssign}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium mb-2">Description</label>
            <input
              type="text"
              value={descripion}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block font-medium mb-2">Company Name</label>
            <input
              type="text"
              value={companyname}
              onChange={(e) => setCompanyname(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Quantity */}
          <div>
            <label className="block font-medium mb-2">Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block font-medium mb-2">Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Ingredients */}
          <div>
            <label className="block font-medium mb-2">Ingredients</label>
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Expiry */}
          <div>
            <label className="block font-medium mb-2">Expiry Date</label>
            <input
              type="datetime-local"
              value={expirydate}
              onChange={(e) => setExpirydate(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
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
          {productid ? (
            <button
              onClick={() => updatestocks(productid)}
              className="bg-green-600 text-white px-8 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Update
            </button>
          ) : (
            <button
              onClick={addproducts}
              className="bg-indigo-600 text-white px-8 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Submit
            </button>
          )}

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