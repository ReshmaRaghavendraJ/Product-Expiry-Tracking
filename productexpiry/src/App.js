import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Components/Home";
import Login from "./Components/Login";
import About from "./Components/About";
import Contact from "./Components/Contact";
import AddStaff from "./Components/AddStaff";
import AddProducts from "./Components/AddProducts";
import Viewstaffs from "./Components/Viewstaffs";
import AddCategory from "./Components/AddCategory";
import ViewCategory from "./Components/ViewCategory";
import Viewexpiringproducts from "./Components/Viewexpiringproducts";
import Productoffers from "./Components/Productoffers";
import Updateprofile from "./Components/Updateprofile";
import Viewexpiringprod from "./Components/Viewexpiringprod";
import Bestdeals from "./Components/Bestdeals";
import AddBilledinfo from "./Components/AddBilledinfo";
import Navbar from "./Components/Navbar";
import Body from "./Components/Body";
import Body2 from "./Components/Body2";
import Body3 from "./Components/Body3";
import Productlist from "./Components/Productlist";
import Admindashboard from "./Components/Admindashboard";
import Staffdashboard from "./Components/Staffdashboard";
import Footer from "./Components/Footer";

export default function App() {
  return (
    <Router>
      {/* Full App Wrapper */}
      <div className="min-h-screen bg-gray-50 flex flex-col">

        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Body />}>
              <Route index element={<Home />} />
              <Route path="Login" element={<Login />} />
              <Route path="About" element={<About />} />
              <Route path="Contact" element={<Contact />} />
            </Route>

            {/* Admin Dashboard */}
            <Route path="/Admindashboard" element={<Admindashboard/>}>
              <Route path="AddStaff" element={<AddStaff />} />
              <Route path="Viewstaffs" element={<Viewstaffs />} />
              <Route path="AddCategory" element={<AddCategory />} />
              <Route path="ViewCategory" element={<ViewCategory />} />
              <Route
                path="Viewexpiringproducts"
                element={<Viewexpiringproducts />}
              />
              <Route path="Productoffers" element={<Productoffers />} />
            </Route>

            <Route
              path="/Admindashboard/Productlist/:categoryid"
              element={<Productlist />}
            />

            {/* Staff Dashboard */}
            <Route path="/Staffdashboard" element={<Staffdashboard/>}>
              <Route path="AddProducts" element={<AddProducts />} />
              <Route path="Viewexpiringprod" element={<Viewexpiringprod />} />
              <Route path="Bestdeals" element={<Bestdeals />} />
              <Route path="AddBilledinfo" element={<AddBilledinfo />} />
              <Route path="Updateprofile" element={<Updateprofile />} />
            </Route>
          </Routes>
        </main>

        {/* Toast Notifications */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="colored"
          toastClassName="rounded-xl shadow-lg"
        />
      </div>
      <Footer/>
    </Router>
  );
}