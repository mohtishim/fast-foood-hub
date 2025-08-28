import React, { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../Config/Config";
import Navbar from "../Components/Navbar/Navbar";
import BackButton from "../Components/BackButton/BackButton";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewMap, setReviewMap] = useState({});

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const snapshot = await getDocs(collection(db, "orders"));
        const list = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setOrders(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const markCompleted = async (orderId) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { status: "Completed" });
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: "Completed" } : o
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const saveReview = async (orderId) => {
    const text = reviewMap[orderId]?.trim();
    if (!text) return alert("Please enter a review.");

    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { review: text });
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, review: text } : o))
      );
      setReviewMap((prev) => ({ ...prev, [orderId]: "" }));
      alert("Review submitted ✅");
    } catch (err) {
      console.error(err);
      alert("Failed to save review.");
    }
  };

  if (loading) return <p className="p-4 text-center">Loading orders...</p>;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-5xl mx-auto py-8 px-4">
        <BackButton />
        <h1 className="text-3xl font-bold mb-6 text-gray-800">All Orders</h1>

        {orders.length === 0 ? (
          <p className="text-gray-600">No orders found.</p>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center transition hover:shadow-2xl"
              >
                {/* Order Details */}
                <div className="flex-1 mb-4 md:mb-0">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {order.productName} - Rs.{order.productPrice}
                  </h2>
                  <p className="text-gray-600">
                    <span className="font-medium">Customer:</span>{" "}
                    {order.customerName} ({order.phone})
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Address:</span> {order.address}
                  </p>
                  <p
                    className={`mt-2 font-semibold ${
                      order.status === "Pending"
                        ? "text-orange-500"
                        : "text-green-600"
                    }`}
                  >
                    Status: {order.status}
                  </p>
                  {order.review && (
                    <p className="mt-2 text-gray-800 bg-gray-50 p-3 rounded-lg">
                      <strong>Review:</strong> {order.review}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-3 md:space-y-0 md:space-x-3 md:flex-row items-start">
                  {order.status === "Pending" && (
                    <button
                      onClick={() => markCompleted(order.id)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      Mark Completed
                    </button>
                  )}

                  {!order.review && (
                    <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-2">
                      <textarea
                        className="border rounded-lg p-2 w-full md:w-64"
                        placeholder="Write a review..."
                        value={reviewMap[order.id] || ""}
                        onChange={(e) =>
                          setReviewMap((prev) => ({
                            ...prev,
                            [order.id]: e.target.value,
                          }))
                        }
                      />
                      <button
                        onClick={() => saveReview(order.id)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                      >
                        Submit Review
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
