import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Config/Config";
import BranchNavbar from "../BranchComponents/BranchNavbar";
import BranchDashboard from "../BranchComponents/BranchDashboard";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const branchId = localStorage.getItem("branchId"); // saved at login

  const fetchProducts = async () => {
    try {
      if (!branchId) {
        console.error("No branch ID found for this manager.");
        return;
      }

      const querySnapshot = await getDocs(
        collection(db, `branches/${branchId}/products`)
      );

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="h-screen flex flex-col">
      <BranchNavbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        
          <BranchDashboard />
        

        {/* Products Table */}
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-6">
            Products for Your Branch
          </h1>

          {products.length === 0 ? (
            <p className="text-gray-600">No products found.</p>
          ) : (
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border border-gray-300 px-4 py-2">Name</th>
                  <th className="border border-gray-300 px-4 py-2">Details</th>
                  <th className="border border-gray-300 px-4 py-2">Quantity</th>
                  <th className="border border-gray-300 px-4 py-2">Price</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-100">
                    <td className="border border-gray-300 px-4 py-2">
                      {p.name}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {p.details}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {p.availableQuantity}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      ${p.price}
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

export default ProductList;
