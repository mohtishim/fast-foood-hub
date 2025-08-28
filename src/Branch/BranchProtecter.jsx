import React from "react";
import { Outlet } from "react-router-dom";
import Login from "../Screens/Login";

const BranchProtecter = () => {
  let userRole = localStorage.getItem("role");
  return userRole === "branch" ? <Outlet /> : <Login />;
};

export default BranchProtecter;
