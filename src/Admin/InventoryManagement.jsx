// src/Admin/InventoryManagement.jsx
import React, { useEffect, useState } from "react";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";
import BackButton from "../Components/BackButton/BackButton";

import { db } from "../Config/Config";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  increment,
} from "firebase/firestore";

const InventoryManagement = () => {
  const [loading, setLoading] = useState(true);
  const [branches, setBranches] = useState([]); // [{id, name, products: [{id, name, availableQuantity, price, details}]}]
  const [error, setError] = useState("");
  // store “increase-by” values keyed by branch+product
  const [bumpMap, setBumpMap] = useState({}); // { `${branchId}_${productId}`: 0 }

  const keyFor = (branchId, productId) => `${branchId}_${productId}`;

  const fetchAll = async () => {
    try {
      setLoading(true);
      setError("");

      // 1) get all branches
      const branchesSnap = await getDocs(collection(db, "branches"));
      const rawBranches = branchesSnap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      // 2) for each branch get its products
      const withProducts = await Promise.all(
        rawBranches.map(async (b) => {
          const productsSnap = await getDocs(
            collection(db, `branches/${b.id}/products`)
          );
          const products = productsSnap.docs.map((p) => ({
            id: p.id,
            ...p.data(),
          }));
          return { ...b, products };
        })
      );

      setBranches(withProducts);
    } catch (err) {
      console.error(err);
      setError("Failed to load inventory. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleIncrease = async (branchId, productId) => {
    const k = keyFor(branchId, productId);
    const delta = Number(bumpMap[k] ?? 0);

    if (!delta || Number.isNaN(delta)) {
      alert("Enter a valid number to increase by.");
      return;
    }

    try {
      const ref = doc(db, `branches/${branchId}/products/${productId}`);
      await updateDoc(ref, { availableQuantity: increment(delta) });

      // update UI instantly
      setBranches((prev) =>
        prev.map((b) =>
          b.id === branchId
            ? {
                ...b,
                products: b.products.map((p) =>
                  p.id === productId
                    ? {
                        ...p,
                        availableQuantity: Number(p.availableQuantity || 0) + delta,
                      }
                    : p
                ),
              }
            : b
        )
      );

      // clear the input for this row
      setBumpMap((prev) => ({ ...prev, [k]: "" }));
    } catch (err) {
      console.error(err);
      alert("Failed to update quantity.");
    }
  };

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
          <BackButton />
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Inventory Management
          </h1>

          {loading && (
            <div className="bg-white shadow rounded-xl p-6">Loading…</div>
          )}
          {error && (
            <div className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-4 mb-4">
              {error}
            </div>
          )}

          {!loading && !error && branches.length === 0 && (
            <div className="bg-white shadow rounded-xl p-6">
              No branches found.
            </div>
          )}

          {!loading &&
            branches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white rounded-xl shadow mb-8 overflow-hidden"
              >
                <div className="px-6 py-4 border-b">
                  <h2 className="text-lg font-semibold">
                    {branch.name || "Unnamed Branch"}
                  </h2>
                  {branch.address && (
                    <p className="text-sm text-gray-500">{branch.address}</p>
                  )}
                </div>

                <div className="p-6 overflow-x-auto">
                  {branch.products?.length ? (
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-50 text-left">
                          <th className="p-3 border">Product</th>
                          <th className="p-3 border">Details</th>
                          <th className="p-3 border">Price</th>
                          <th className="p-3 border">Available Qty</th>
                          <th className="p-3 border w-64">Increase By</th>
                          <th className="p-3 border">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {branch.products.map((product) => {
                          const k = keyFor(branch.id, product.id);
                          return (
                            <tr
                              key={product.id}
                              className="hover:bg-gray-50 align-top"
                            >
                              <td className="p-3 border">
                                <div className="font-medium">
                                  {product.name}
                                </div>
                              </td>
                              <td className="p-3 border text-sm text-gray-600">
                                {product.details || "-"}
                              </td>
                              <td className="p-3 border">
                                {product.price ? `Rs.${product.price}` : "-"}
                              </td>
                              <td className="p-3 border">
                                {product.availableQuantity ?? 0}
                              </td>
                              <td className="p-3 border">
                                <input
                                  type="number"
                                  min="1"
                                  className="w-full border rounded-lg px-3 py-2"
                                  placeholder="e.g. 10"
                                  value={bumpMap[k] ?? ""}
                                  onChange={(e) =>
                                    setBumpMap((prev) => ({
                                      ...prev,
                                      [k]: e.target.value,
                                    }))
                                  }
                                />
                              </td>
                              <td className="p-3 border">
                                <button
                                  onClick={() =>
                                    handleIncrease(branch.id, product.id)
                                  }
                                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                >
                                  Apply
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-gray-500">No products in this branch.</p>
                  )}
                </div>
              </div>
            ))}
        </main>
      </div>
    </div>
  );
};

export default InventoryManagement;
