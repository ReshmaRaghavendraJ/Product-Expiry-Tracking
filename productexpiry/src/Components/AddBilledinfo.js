import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function AddBilledinfo() {
  const [customername, setCustomername] = useState("");
  const [mobileno, setMobileno] = useState("");
  const [productDetails, setProductDetails] = useState(null);
  const [productid, setProductid] = useState("");
  const [showTextbox, setShowTextbox] = useState(false);
  const [prodlist, setProdlist] = useState([]);
  const [qty, setQty] = useState({});
  const [total, setTotal] = useState({});
  const [nettotal, setNettotal] = useState(0);
  const [billno, setBillno] = useState(null);
  const [saleslist, setSaleslist] = useState([]);
  const [hidesales, setHidesales] = useState(false);

  function clearAll() {
    setCustomername("");
    setMobileno("");
  }

  function addBilledDetails() {
    const obj = { customername, mobileno };
    axios
      .post("http://localhost:8080/addbilleddetails", obj)
      .then((res) => {
        toast.success(res.data.message);
        setBillno(res.data.billno);
        setShowTextbox(true);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error occurred");
      });
  }

  function getProducts() {
    if (!productid || isNaN(productid)) {
      toast.error("Please enter valid Product ID");
      return;
    }

    axios
      .get(`http://localhost:8080/getproducts/${Number(productid)}`)
      .then((res) => {
        setProductDetails(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Product not found");
      });
  }

  function updateGrandTotal(updatedTotals) {
    const sum = Object.values(updatedTotals).reduce(
      (acc, curr) => acc + curr,
      0
    );
    setNettotal(sum);
  }

  function addProductToList() {
    if (!productDetails) return;

    const updatedList = [...prodlist, productDetails];
    setProdlist(updatedList);

    const prodId = productDetails.productid;

    setQty((prev) => ({ ...prev, [prodId]: 1 }));
    setTotal((prev) => ({
      ...prev,
      [prodId]: productDetails.price,
    }));

    updateGrandTotal({
      ...total,
      [prodId]: productDetails.price,
    });

    setProductDetails(null);
    setProductid("");
  }

  function handleQuantityChange(product, value) {
    const newQty = parseInt(value) || 0;
    const newTotal = newQty * product.price;
    const prodId = product.productid;

    setQty((prev) => ({ ...prev, [prodId]: newQty }));
    setTotal((prev) => ({ ...prev, [prodId]: newTotal }));

    updateGrandTotal({
      ...total,
      [prodId]: newTotal,
    });
  }

  function saveSalesDetails() {
    if (!billno) {
      toast.error("Please add billed details first");
      return;
    }

    const salesEntries = prodlist.map((product) => ({
      qty: qty[product.productid],
      total: total[product.productid],
    }));

    Promise.all(
      salesEntries.map((entry, index) =>
        axios.post(
          `http://localhost:8080/addsalesinfo/${billno}/${prodlist[index].productid}`,
          entry
        )
      )
    )
      .then(() => {
        toast.success("Sales Saved Successfully");
        setProdlist([]);
        setQty({});
        setTotal({});
        setNettotal(0);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error saving sales");
      });
  }

  function displaysalesinfo() {
    axios
      .get("http://localhost:8080/displaysalesinfo")
      .then((res) => {
        setSaleslist(res.data);
        setHidesales(true);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching sales");
      });
  }

  function generatePDF() {
    if (!saleslist.length) {
      toast.error("No sales details to print");
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Sales Details Report", 14, 10);

    const columns = [
      "Customer",
      "Mobile",
      "Bill No",
      "Product",
      "Qty",
      "Price",
      "Total",
      "Net Total",
    ];

    const rows = saleslist.map((item) => [
      item.billed1?.customername,
      item.billed1?.mobileno,
      item.billed1?.billno,
      item.products2?.productname,
      item.qty,
      item.products2?.price,
      item.total,
      item.billed1?.nettotal,
    ]);

    autoTable(doc, {
      head: [columns],
      body: rows,
      startY: 20,
    });

    doc.save("Sales_Report.pdf");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        Add Billed Details
      </h1>

      {/* Customer Form */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg space-y-4">
        <input
          type="text"
          placeholder="Customer Name"
          value={customername}
          onChange={(e) => setCustomername(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
        />

        <input
          type="text"
          placeholder="Mobile No"
          value={mobileno}
          onChange={(e) => setMobileno(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
        />

        <button
          onClick={addBilledDetails}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg"
        >
          Add +
        </button>
      </div>

      {/* Product Search */}
      {showTextbox && (
        <div className="max-w-xl mx-auto mt-6 flex gap-2">
          <input
            type="text"
            value={productid}
            onChange={(e) =>
              setProductid(e.target.value.replace(/\D/g, ""))
            }
            placeholder="Enter Product ID"
            className="flex-1 border rounded-lg px-4 py-2"
          />
          <button
            onClick={getProducts}
            className="bg-blue-600 text-white px-4 rounded-lg"
          >
            Search
          </button>
        </div>
      )}

      {/* Product Details */}
      {productDetails && (
        <div className="max-w-xl mx-auto mt-6 bg-white p-6 rounded-xl shadow">
          <p><strong>Name:</strong> {productDetails.productname}</p>
          <p><strong>Company:</strong> {productDetails.companyname}</p>
          <p><strong>Price:</strong> ₹{productDetails.price}</p>

          <button
            onClick={addProductToList}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Add to List
          </button>
        </div>
      )}

      {/* Selected Products */}
      {prodlist.length > 0 && (
        <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">
          <table className="w-full border">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-2">Product</th>
                <th>Company</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {prodlist.map((product, index) => (
                <tr key={index} className="text-center border-t">
                  <td>{product.productname}</td>
                  <td>{product.companyname}</td>
                  <td>₹{product.price}</td>
                  <td>
                    <input
                      type="number"
                      value={qty[product.productid] || 1}
                      min="1"
                      onChange={(e) =>
                        handleQuantityChange(product, e.target.value)
                      }
                      className="w-20 border rounded px-2"
                    />
                  </td>
                  <td>
                    ₹{total[product.productid] || product.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="text-right mt-4 font-bold text-blue-600">
            Grand Total: ₹{nettotal}
          </h3>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={saveSalesDetails}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
        >
          Save
        </button>

        <button
          onClick={displaysalesinfo}
          className="bg-red-500 text-white px-6 py-2 rounded-lg"
        >
          Show
        </button>

        <button
          onClick={generatePDF}
          className="bg-green-600 text-white px-6 py-2 rounded-lg"
        >
          Print
        </button>
      </div>

      {/* Sales List */}
      {hidesales && (
        <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-center">
            Sales Details
          </h2>

          <table className="w-full border">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Bill</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
                <th>Net Total</th>
              </tr>
            </thead>
            <tbody>
              {saleslist.map((item, index) => (
                <tr key={index} className="text-center border-t">
                  <td>{item.billed1.customername}</td>
                  <td>{item.billed1.mobileno}</td>
                  <td>{item.billed1.billno}</td>
                  <td>{item.products2.productname}</td>
                  <td>{item.qty}</td>
                  <td>{item.products2.price}</td>
                  <td>{item.total}</td>
                  <td>{item.billed1.nettotal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}