import React, { useEffect, useState } from "react";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";
import BackButton from "../Components/BackButton/BackButton";

import { db } from "../Config/Config";
import { collection, getDocs, addDoc } from "firebase/firestore";

const AddProduct = () => {
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [productData, setProductData] = useState({
    name: "",
    details: "",
    availableQuantity: "",
    price: "",
  });

  // Fetch branches for dropdown
  const fetchBranches = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "branches"));
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setBranches(data);
    } catch (error) {
      console.error("Error fetching branches:", error);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  // Save product to Firestore under specific branch
  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!selectedBranch) {
      alert("Please select a branch.");
      return;
    }

    try {
      await addDoc(collection(db, `branches/${selectedBranch}/products`), {
        ...productData,
        createdAt: new Date(),
      });
      alert("✅ Product added successfully!");
      // Reset form
      setProductData({
        name: "",
        details: "",
        availableQuantity: "",
        price: "",
      });
      setSelectedBranch("");
    } catch (error) {
      console.error("Error adding product:", error);
      alert("❌ Failed to add product.");
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Navbar */}
      <AdminNavbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md border-r">
          <Dashboard />
        </aside>

        {/* Right Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <BackButton />
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Add Product
          </h1>

          <div className="bg-white rounded-lg shadow-md p-6">
            <form
              onSubmit={handleAddProduct}
              className="space-y-4 max-w-lg mx-auto"
            >
              {/* Product Name */}
              <div>
                <label className="block text-gray-700 mb-1">Product Name</label>
                <input
                  type="text"
                  value={productData.name}
                  onChange={(e) =>
                    setProductData({ ...productData, name: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Enter product name"
                  required
                />
              </div>

              {/* Product Details */}
              <div>
                <label className="block text-gray-700 mb-1">Details</label>
                <textarea
                  value={productData.details}
                  onChange={(e) =>
                    setProductData({ ...productData, details: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Enter product details"
                  rows="3"
                  required
                />
              </div>

              {/* Available Quantity */}
              <div>
                <label className="block text-gray-700 mb-1">
                  Available Quantity
                </label>
                <input
                  type="number"
                  value={productData.availableQuantity}
                  onChange={(e) =>
                    setProductData({
                      ...productData,
                      availableQuantity: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="e.g. 100"
                  required
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-gray-700 mb-1">Price</label>
                <input
                  type="number"
                  value={productData.price}
                  onChange={(e) =>
                    setProductData({ ...productData, price: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2"
                  placeholder="Enter price"
                  required
                />
              </div>

              {/* Branch Dropdown */}
              <div>
                <label className="block text-gray-700 mb-1">
                  Select Branch
                </label>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  required
                >
                  <option value="">-- Select Branch --</option>
                  {branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Add Product
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddProduct;
