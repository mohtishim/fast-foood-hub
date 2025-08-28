import React from 'react'
import { Outlet } from 'react-router-dom'
import Login from '../Screens/Login'

const AdminProtecter = () => {
    let userId = localStorage.getItem("role")
  return userId === 'admin' ? <Outlet /> : <Login />
}

export default AdminProtecter
