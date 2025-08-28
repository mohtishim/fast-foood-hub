import React, { useEffect, useState } from "react";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";
import BackButton from "../Components/BackButton/BackButton";

import { db } from "../Config/Config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { Button } from "flowbite-react";

const ManageBranches = () => {
  const [branches, setBranches] = useState([]);

  // Firestore se branches fetch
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

  // Delete branch
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "branches", id));
      alert("Branch Deleted ❌");
      setBranches(branches.filter((branch) => branch.id !== id));
    } catch (error) {
      console.error("Error deleting branch:", error);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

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
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Manage Branches
          </h1>

          <div className="bg-white rounded-lg shadow-md p-6">
            {branches.length === 0 ? (
              <p className="text-gray-500">No branches found.</p>
            ) : (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="p-3 border">Branch Name</th>
                    <th className="p-3 border">Email</th>
                    <th className="p-3 border">Phone</th>
                    <th className="p-3 border">Address</th>
                    <th className="p-3 border">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {branches.map((branch) => (
                    <tr key={branch.id} className="hover:bg-gray-50">
                      <td className="p-3 border">{branch.name}</td>
                      <td className="p-3 border">{branch.email}</td>
                      <td className="p-3 border">{branch.phone}</td>
                      <td className="p-3 border">{branch.address}</td>
                      <td className="p-3 border">
                        <Button
                          color="failure"
                          size="xs"
                          onClick={() => handleDelete(branch.id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ManageBranches;
