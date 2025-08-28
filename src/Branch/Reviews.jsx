import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BranchNavbar from "../BranchComponents/BranchNavbar";
import BranchDashboard from "../BranchComponents/BranchDashboard";
import { db } from "../Config/Config";
import { collection, getDocs } from "firebase/firestore";

const Reviews = () => {
  const { id: branchId } = useParams(); // get branch ID from route
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    if (!branchId) return;
    try {
      setLoading(true);
      const snap = await getDocs(collection(db, `branches/${branchId}/orders`));
      const data = snap.docs
        .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
        .filter((order) => order.review);
      setReviews(data);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [branchId]);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <BranchNavbar />

      <div className="flex flex-1 overflow-hidden">
        <BranchDashboard />

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Customer Reviews
          </h1>

          {loading && <p>Loading reviews…</p>}
          {!loading && reviews.length === 0 && (
            <p className="text-gray-500">No reviews yet.</p>
          )}

          <div className="space-y-4">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center transition hover:shadow-2xl"
              >
                <div className="flex-1 mb-4 md:mb-0">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Product: {r.productName}
                  </h2>
                  <p className="text-gray-600">
                    Customer: {r.customerName} ({r.phone})
                  </p>
                  <p className="mt-2 text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {r.review}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reviews;
