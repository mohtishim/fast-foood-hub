import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../Config/Config";
import { doc, getDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import Navbar from "../Components/Navbar/Navbar";
import BackButton from "../Components/BackButton/BackButton";

const BuyOrder = () => {
  const { branchId, productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form state
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productRef = doc(db, "branches", branchId, "products", productId);
        const productSnap = await getDoc(productRef);
        if (productSnap.exists()) {
          setProduct({ id: productSnap.id, ...productSnap.data() });
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [branchId, productId]);

  const handleOrder = async (e) => {
    e.preventDefault();
    if (!customerName || !phone || !address) {
      alert("Please fill all details");
      return;
    }

    try {
      await addDoc(collection(db, "orders"), {
        branchId,
        productId,
        productName: product.name,
        productPrice: product.price,
        customerName,
        phone,
        address,
        paymentMethod: "Cash on Delivery",
        status: "Pending", // employees can update later
        createdAt: serverTimestamp(),
      });

      alert("Order placed successfully ✅");
      navigate("/"); // redirect back to home
    } catch (error) {
      console.error("Error saving order:", error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <br />
        <BackButton/>
      <main className="flex-1 flex items-center justify-center">
        {product ? (
          <div className="bg-white shadow-xl rounded-xl p-8 w-[400px]">
            <img
              src={`https://source.unsplash.com/400x300/?fastfood,${product.name}`}
              alt={product.name}
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">Price: ${product.price}</p>

            {/* Order Form */}
            <form onSubmit={handleOrder} className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <textarea
                placeholder="Delivery Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />

              {/* Fixed payment method */}
              <p className="text-gray-700 font-semibold">
                Payment Method: <span className="text-green-600">Cash on Delivery</span>
              </p>

              <button
                type="submit"
                className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Place Order
              </button>
            </form>
          </div>
        ) : (
          <p>Product not found!</p>
        )}
      </main>
    </div>
  );
};

export default BuyOrder;
