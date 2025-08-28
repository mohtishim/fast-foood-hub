import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Config/Config"; 
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const [branchCount, setBranchCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [offerCount, setOfferCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // 🔹 Fetch branches
        const branchSnap = await getDocs(collection(db, "branches"));
        setBranchCount(branchSnap.size);

        // 🔹 Loop through each branch to count products
        let totalProducts = 0;
        for (const branchDoc of branchSnap.docs) {
          const productsSnap = await getDocs(
            collection(db, `branches/${branchDoc.id}/products`)
          );
          totalProducts += productsSnap.size;
        }
        setProductCount(totalProducts);

        // 🔹 Fetch employees nested under branches
        let totalEmployees = 0;
        for (const branchDoc of branchSnap.docs) {
          const empSnap = await getDocs(
            collection(db, `branches/${branchDoc.id}/employees`)
          );
          totalEmployees += empSnap.size;
        }
        setEmployeeCount(totalEmployees);

        // 🔹 Fetch offers
        const offerSnap = await getDocs(collection(db, "offers"));
        setOfferCount(offerSnap.size);
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    fetchCounts();
  }, []);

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
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            📊 Admin Dashboard
          </h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Branches */}
            <div className="bg-white shadow-md rounded-xl p-6 text-center">
              <h2 className="text-gray-500 text-sm">Total Branches</h2>
              <p className="text-2xl font-bold text-indigo-600">{branchCount}</p>
              <button
                onClick={() => navigate("/admin/manage-branches")}
                className="mt-3 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
              >
                Manage
              </button>
            </div>

            {/* Products */}
            <div className="bg-white shadow-md rounded-xl p-6 text-center">
              <h2 className="text-gray-500 text-sm">Products</h2>
              <p className="text-2xl font-bold text-green-600">{productCount}</p>
              <button
                onClick={() => navigate("/admin/all-products")}
                className="mt-3 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
              >
                View
              </button>
            </div>

            {/* Employees */}
            <div className="bg-white shadow-md rounded-xl p-6 text-center">
              <h2 className="text-gray-500 text-sm">Employees</h2>
              <p className="text-2xl font-bold text-yellow-600">{employeeCount}</p>
              <button
                onClick={() => navigate("/admin/employee-list")}
                className="mt-3 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
              >
                Manage
              </button>
            </div>

            {/* Offers */}
            <div className="bg-white shadow-md rounded-xl p-6 text-center">
              <h2 className="text-gray-500 text-sm">Active Offers</h2>
              <p className="text-2xl font-bold text-pink-600">{offerCount}</p>
              <button
                onClick={() => navigate("/admin/offers-discounts")}
                className="mt-3 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600"
              >
                View
              </button>
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="mt-8 bg-white p-6 shadow-md rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <p className="text-gray-500">
              Here you can show charts, tables or logs...
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
