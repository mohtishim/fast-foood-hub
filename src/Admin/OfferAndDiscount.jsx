// src/Admin/OffersDiscounts.jsx
import React, { useEffect, useState } from "react";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";
import BackButton from "../Components/BackButton/BackButton";

import { db } from "../Config/Config"; // ✅ Corrected path
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const OffersDiscounts = () => {
  const [offers, setOffers] = useState([]);
  const [newOffer, setNewOffer] = useState({
    title: "",
    description: "",
    discountType: "percentage",
    value: "",
  });

  // Fetch offers
  const fetchOffers = async () => {
    try {
      const snapshot = await getDocs(collection(db, "offers"));
      setOffers(snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
    } catch (error) {
      console.error("Error fetching offers:", error);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  // Add new offer
  const handleAddOffer = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "offers"), newOffer);
      setNewOffer({
        title: "",
        description: "",
        discountType: "percentage",
        value: "",
      });
      fetchOffers(); // refresh list without reload
    } catch (error) {
      console.error("Error adding offer:", error);
    }
  };

  // Delete offer
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "offers", id));
      setOffers(offers.filter((offer) => offer.id !== id));
    } catch (error) {
      console.error("Error deleting offer:", error);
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
          <h1 className="text-2xl font-bold mb-6">Offers & Discounts</h1>

          {/* Add Offer Form */}
          <form
            onSubmit={handleAddOffer}
            className="bg-white shadow rounded p-6 mb-6 max-w-lg"
          >
            <h2 className="text-lg font-semibold mb-2">Add New Offer</h2>
            <input
              type="text"
              placeholder="Title"
              value={newOffer.title}
              onChange={(e) =>
                setNewOffer({ ...newOffer, title: e.target.value })
              }
              className="border p-2 rounded w-full mb-2"
              required
            />
            <textarea
              placeholder="Description"
              value={newOffer.description}
              onChange={(e) =>
                setNewOffer({ ...newOffer, description: e.target.value })
              }
              className="border p-2 rounded w-full mb-2"
              required
            ></textarea>
            <select
              value={newOffer.discountType}
              onChange={(e) =>
                setNewOffer({ ...newOffer, discountType: e.target.value })
              }
              className="border p-2 rounded w-full mb-2"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount</option>
              <option value="special">Special Offer</option>
            </select>
            <input
              type="number"
              placeholder="Value"
              value={newOffer.value}
              onChange={(e) =>
                setNewOffer({ ...newOffer, value: e.target.value })
              }
              className="border p-2 rounded w-full mb-2"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Add Offer
            </button>
          </form>

          {/* List Offers */}
          <h2 className="text-lg font-semibold mb-2">All Offers</h2>
          <div className="space-y-2">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded"
              >
                <div>
                  <p className="font-bold">{offer.title}</p>
                  <p className="text-sm">{offer.description}</p>
                  <p className="text-sm">
                    {offer.discountType} - {offer.value}
                  </p>
                </div>
                <div>
                  
                  <button
                    onClick={() => handleDelete(offer.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default OffersDiscounts;
