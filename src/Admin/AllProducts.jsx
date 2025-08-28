import React, { useEffect, useState } from "react";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";
import BackButton from "../Components/BackButton/BackButton";

import { db } from "../Config/Config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const AllProducts = () => {
  const [branches, setBranches] = useState([]);
  const navigate = useNavigate();

  // Fetch all branches and their products
  const fetchBranchesWithProducts = async () => {
    try {
      const branchSnapshot = await getDocs(collection(db, "branches"));
      const branchData = await Promise.all(
        branchSnapshot.docs.map(async (branchDoc) => {
          const productsSnapshot = await getDocs(
            collection(db, `branches/${branchDoc.id}/products`)
          );
          const products = productsSnapshot.docs.map((prodDoc) => ({
            id: prodDoc.id,
            ...prodDoc.data(),
          }));
          return { id: branchDoc.id, ...branchDoc.data(), products };
        })
      );
      setBranches(branchData);
    } catch (error) {
      console.error("Error fetching branches/products:", error);
    }
  };

  useEffect(() => {
    fetchBranchesWithProducts();
  }, []);

  // Delete a product from a branch
  const handleDeleteProduct = async (branchId, productId) => {
    try {
      await deleteDoc(doc(db, `branches/${branchId}/products`, productId));
      alert("❌ Product deleted");
      // refresh list
      fetchBranchesWithProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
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
            All Products by Branch
          </h1>

          {branches.length === 0 ? (
            <p className="text-gray-500">No branches found.</p>
          ) : (
            branches.map((branch) => (
              <div key={branch.id} className="mb-8">
                <h2 className="text-xl font-semibold text-indigo-600 mb-4">
                  {branch.name}
                </h2>

                {branch.products && branch.products.length > 0 ? (
                  <table className="w-full border-collapse mb-4">
                    <thead>
                      <tr className="bg-gray-100 text-left">
                        <th className="p-3 border">Name</th>
                        <th className="p-3 border">Details</th>
                        <th className="p-3 border">Available Qty</th>
                        <th className="p-3 border">Price</th>
                        <th className="p-3 border">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {branch.products.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="p-3 border">{product.name}</td>
                          <td className="p-3 border">{product.details}</td>
                          <td className="p-3 border">
                            {product.availableQuantity}
                          </td>
                          <td className="p-3 border">Rs.{product.price}</td>
                          <td className="p-3 border space-x-2">
                            {/* <button
                              onClick={() =>
                                navigate(
                                  `/admin/edit-product/${branch.id}/${product.id}`
                                )
                              }
                              className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                            >
                              Edit
                            </button> */}
                            <button
                              onClick={() =>
                                handleDeleteProduct(branch.id, product.id)
                              }
                              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-gray-500">
                    No products found in this branch.
                  </p>
                )}
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
};

export default AllProducts;
