import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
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
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>Fast Food Hub</div>

      {/* Right side links */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        {/* Orders Link */}
        <Link
          to="/orders"
          style={{
            padding: "6px 12px",
            background: "#22c55e",
            border: "none",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
            textDecoration: "none",
          }}
        >
          Orders
        </Link>

        {/* Logout Button */}
        <button
          onClick={handleProfileClick}
          style={{
            padding: "6px 12px",
            background: "#3b82f6",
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

export default Navbar;
