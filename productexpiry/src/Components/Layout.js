import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

export default function  () {
  return (
    <div style={{ display: "flex" }}>
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet /> {/* This will render Home, Login, About, Contact dynamically */}
      </div>
    </div>
  )
}
