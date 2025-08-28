import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";

const EditProduct = () => {
  const { branchId, productId } = useParams(); // must match route!
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    image: ""
  });

  // Fetch product by branch + id
  useEffect(() => {
    if (!branchId || !productId) return;
    axios
      .get(`http://localhost:3000/branches/${branchId}/products/${productId}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("❌ Fetch error:", err));
  }, [branchId, productId]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios
      .put(
        `http://localhost:3000/branches/${branchId}/products/${productId}`,
        product
      )
      .then(() => {
        alert("✅ Product updated successfully!");
        navigate("/admin/all-products");
      })
      .catch((err) => console.error("❌ Update error:", err));
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <AdminNavbar />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 bg-white shadow-md border-r">
          <Dashboard />
        </aside>
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Product</h1>

          <form
            onSubmit={handleUpdate}
            className="bg-white shadow-md rounded-xl p-6 space-y-4 max-w-lg"
          >
            <div>
              <label className="block text-gray-700">Product Name</label>
              <input
                type="text"
                name="name"
                value={product.name}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700">Price</label>
              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700">Description</label>
              <textarea
                name="description"
                value={product.description}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label className="block text-gray-700">Image URL</label>
              <input
                type="text"
                name="image"
                value={product.image}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Update Product
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default EditProduct;
