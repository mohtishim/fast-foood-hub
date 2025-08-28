import React from "react";
import { Link, useNavigate } from "react-router-dom";

const BranchNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("uid");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav
      style={{
        width: "100%",
        height: "60px",
        background: "#1e293b",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
      }}
    >
      {/* Left side brand / logo */}
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>Branch Panel</div>

      {/* Right side links */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/branch" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </Link>
        <Link to="/branch/inventory" style={{ color: "white", textDecoration: "none" }}>
          Inventory
        </Link>
        <Link to="/branch/employees" style={{ color: "white", textDecoration: "none" }}>
          Employees
        </Link>
        <Link to="/branch/reviews" style={{ color: "white", textDecoration: "none" }}>
          Reviews
        </Link>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          style={{
            padding: "6px 12px",
            background: "#ef4444",
            border: "none",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default BranchNavbar;
