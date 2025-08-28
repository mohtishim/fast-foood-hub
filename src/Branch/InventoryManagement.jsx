// BranchInventoryManagement.jsx
import React, { useEffect, useState } from "react";
import BranchNavbar from "../BranchComponents/BranchNavbar";
import BranchDashboard from "../BranchComponents/BranchDashboard";

import { db } from "../Config/Config";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  increment,
} from "firebase/firestore";

const BranchInventoryManagement = () => {
  const [branchId, setBranchId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [bumpMap, setBumpMap] = useState({});

  // Load branchId from localStorage (or context)
  useEffect(() => {
    const storedId = localStorage.getItem("branchId");
    if (storedId) {
      setBranchId(storedId);
    } else {
      setError("Branch ID missing. Please log in again.");
      setLoading(false);
    }
  }, []);

  // Fetch products for THIS branch
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Fetching from:", `branches/${branchId}/products`);
      const snap = await getDocs(collection(db, `branches/${branchId}/products`));
      const data = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load inventory.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (branchId) fetchProducts();
  }, [branchId]);

  // Handle stock increase
  const handleIncrease = async (productId) => {
    const delta = Number(bumpMap[productId] ?? 0);
    if (!delta || Number.isNaN(delta)) {
      alert("Enter a valid number.");
      return;
    }

    try {
      const ref = doc(db, `branches/${branchId}/products/${productId}`);
      await updateDoc(ref, { availableQuantity: increment(delta) });

      // update UI instantly
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId
            ? { ...p, availableQuantity: (Number(p.availableQuantity) || 0) + delta }
            : p
        )
      );

      setBumpMap((prev) => ({ ...prev, [productId]: "" }));
    } catch (err) {
      console.error(err);
      alert("Failed to update.");
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <BranchNavbar />

      <div className="flex flex-1 overflow-hidden">
        <BranchDashboard />

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Branch Inventory</h1>

          {loading && <div className="bg-white p-6 rounded-lg shadow">Loading…</div>}
          {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg">{error}</div>}

          {!loading && products.length === 0 && (
            <p className="text-gray-500">No products found for this branch.</p>
          )}

          {!loading && products.length > 0 && (
            <table className="w-full border-collapse bg-white rounded-lg shadow">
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
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="p-3 border font-medium">{p.name}</td>
                    <td className="p-3 border">{p.details || "-"}</td>
                    <td className="p-3 border">Rs.{p.price}</td>
                    <td className="p-3 border">{p.availableQuantity ?? 0}</td>
                    <td className="p-3 border">
                      <input
                        type="number"
                        min="1"
                        className="w-full border rounded-lg px-3 py-2"
                        placeholder="e.g. 10"
                        value={bumpMap[p.id] ?? ""}
                        onChange={(e) =>
                          setBumpMap((prev) => ({ ...prev, [p.id]: e.target.value }))
                        }
                      />
                    </td>
                    <td className="p-3 border">
                      <button
                        onClick={() => handleIncrease(p.id)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                      >
                        Apply
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </main>
      </div>
    </div>
  );
};

export default BranchInventoryManagement;
