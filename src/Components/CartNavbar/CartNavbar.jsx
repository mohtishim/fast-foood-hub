import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Button } from "flowbite-react";
import { FaShoppingCart, FaSignOutAlt } from "react-icons/fa";

const NavbarComponent = () => {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0); // Replace 'cartItems' with your actual array

  const handleCartClick = () => {
    setCartCount(0); // Resets cart count to 0 on click
  };

  const handleLogoutClick = () => {
    localStorage.removeItem("uid");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <Navbar fluid className="bg-gray-800 text-white h-16">
      <div className="flex items-center">
        {/* Left side: Fast Food heading */}
        <Link to="/" className="text-xl font-bold text-white">
          Fast Food Hub
        </Link>

        {/* Left side: Cart and Location icons */}
        <div className="flex items-center gap-4 ml-6">
          <div className="relative">
            <Link to="/cart" onClick={handleCartClick}>
              <FaShoppingCart className="text-white text-lg cursor-pointer" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
          <Link to="/location">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Right side: Logout icon */}
      <div className="flex items-center">
        <Button
          onClick={handleLogoutClick}
          color="blue"
          className="bg-blue-600 hover:bg-blue-700"
        >
          <FaSignOutAlt className="mr-2" />
          Logout
        </Button>
      </div>
    </Navbar>
  );
};

export default NavbarComponent;