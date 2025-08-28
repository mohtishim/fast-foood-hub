import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../Config/Config";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import Navbar from "../Components/Navbar/Navbar";

const BranchDetails = () => {
  const { id } = useParams(); // branch id from URL
  const [branch, setBranch] = useState(null);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Fetch branch details
  const fetchBranch = async () => {
    try {
      const branchRef = doc(db, "branches", id);
      const branchSnap = await getDoc(branchRef);

      if (branchSnap.exists()) {
        setBranch({ id: branchSnap.id, ...branchSnap.data() });
      }
    } catch (error) {
      console.error("Error fetching branch:", error);
    }
  };

  // Fetch branch products
  const fetchProducts = async () => {
    try {
      const productsRef = collection(db, "branches", id, "products"); // 👈 subcollection
      const querySnapshot = await getDocs(productsRef);
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchBranch();
    fetchProducts();
  }, [id]);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <Navbar />

      <main className="flex-1 p-6 overflow-y-auto">
        {/* Branch Name */}
        {branch ? (
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            {branch.name}
          </h1>
        ) : (
          <p className="text-center text-gray-500">Loading branch...</p>
        )}

        {/* Products */}
        {products.length === 0 ? (
          <p className="text-gray-500 text-center">No products available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
              >
                <img
                  src={`https://source.unsplash.com/400x300/?fastfood,${encodeURIComponent(
                    product.name
                  )}`}
                  alt={product.name}
                  className="h-40 w-full object-cover rounded-lg mb-4"
                  onError={(e) =>
                    (e.target.src =
                      "https://source.unsplash.com/400x300/?fastfood")
                  }
                />
                <h2 className="text-lg font-semibold text-gray-800">
                  {product.name}
                </h2>
                <p className="text-gray-600">Price: Rs.{product.price}</p>
                <button
                  onClick={() => navigate(`/buy/${id}/${product.id}`)}
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default BranchDetails;
