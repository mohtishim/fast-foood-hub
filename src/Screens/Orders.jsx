import React, { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../Config/Config";
import Navbar from "../Components/Navbar/Navbar";
import BackButton from "../Components/BackButton/BackButton";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "orders"));
        const ordersList = querySnapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setOrders(ordersList);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Mark order as completed
  const markCompleted = async (orderId) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { status: "Completed" });
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: "Completed" } : order
        )
      );
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-4xl mx-auto py-8 px-4">
        <BackButton />
        <h1 className="text-2xl font-bold mb-6">All Orders</h1>

        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white shadow-lg rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <h2 className="text-lg font-semibold">
                    {order.productName} (${order.productPrice})
                  </h2>
                  <p className="text-gray-600">
                    Customer: {order.customerName} ({order.phone})
                  </p>
                  <p className="text-gray-600">Address: {order.address}</p>
                  <p
                    className={`font-semibold ${
                      order.status === "Pending"
                        ? "text-orange-500"
                        : "text-green-600"
                    }`}
                  >
                    Status: {order.status}
                  </p>
                </div>
                {order.status === "Pending" && (
                  <button
                    onClick={() => markCompleted(order.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
