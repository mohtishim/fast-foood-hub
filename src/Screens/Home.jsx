import React, { useEffect, useState } from "react";
import { db } from "../Config/Config";
import { collection, getDocs } from "firebase/firestore";
import Navbar from "../Components/Navbar/Navbar";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [branches, setBranches] = useState([]);
  const navigate = useNavigate();

  const fetchBranches = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "branches"));
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setBranches(data);
    } catch (error) {
      console.error("Error fetching branches:", error);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <Navbar />

      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Our Branches
        </h1>

        {branches.length === 0 ? (
          <p className="text-gray-500 text-center">No branches found.</p>
        ) : (
          <div className="flex flex-col items-center gap-6">
            {branches.map((branch) => (
              <div
                key={branch.id}
                onClick={() => navigate(`/branch/${branch.id}`)}
                className="cursor-pointer bg-white overflow-hidden shadow rounded-lg border w-full max-w-md hover:shadow-lg transition"
              >
                {/* Header */}
                <div className="px-4 py-5 sm:px-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    {branch.name}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-gray-500">
                    Branch Information
                  </p>
                </div>

                {/* Body */}
                <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                  <dl className="sm:divide-y sm:divide-gray-200">
                    <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">
                        Address
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                        {branch.address}
                      </dd>
                    </div>
                    <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">
                        Phone
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                        {branch.phone}
                      </dd>
                    </div>
                    <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                      <dt className="text-sm font-medium text-gray-500">
                        Email
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                        {branch.email}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
