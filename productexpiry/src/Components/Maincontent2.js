import React from 'react';
import { Outlet } from 'react-router-dom';

export default function Maincontent() {
  return (
    <div
      style={{
        flex: 1,
        marginLeft: "1px", // Adjust this based on actual sidebar width
        width: "calc(100% - 10px)", // Ensures it takes full width after sidebar
        minHeight: "100vh", // Ensures full-screen height
        boxSizing: "border-box", // Prevents content overflow
        overflowX: "hidden",
      }}
    >
      <Outlet /> {/* This will render AddStaff dynamically */}
    </div>
  );
}
