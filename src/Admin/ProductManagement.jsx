import React from "react";
import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";

const ProductManagement = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Navbar */}
      <AdminNavbar />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md border-r">
          <Dashboard />
        </aside>

        {/* Right Content */}
        <main className="flex-1 p-6 flex flex-col items-center justify-center overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Product Management
          </h1>

          <div className="flex space-x-6">
            {/* Button 1: Add Product */}
            <Button
              color="blue"
              size="lg"
              className="shadow-md hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/add-product")}
            >
              Add New Product
            </Button>

            {/* Button 2: All Products */}
            <Button
              color="gray"
              size="lg"
              className="shadow-md hover:shadow-lg transition-shadow"
              onClick={() => navigate("/admin/all-products")}
            >
              All Products
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductManagement;
