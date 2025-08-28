import React, { useEffect, useState } from "react";
import BranchNavbar from "../BranchComponents/BranchNavbar";
import BranchDashboard from "../BranchComponents/BranchDashboard";
import { db } from "../Config/Config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

const BranchEmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // get branchId from localStorage
  const branchId = localStorage.getItem("branchId");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      if (!branchId) {
        setError("Branch not found.");
        return;
      }

      const snap = await getDocs(collection(db, `branches/${branchId}/employees`));
      const data = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setEmployees(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (employeeId) => {
    const confirm = window.confirm("Are you sure you want to delete this employee?");
    if (!confirm) return;

    try {
      await deleteDoc(doc(db, `branches/${branchId}/employees/${employeeId}`));
      setEmployees((prev) => prev.filter((e) => e.id !== employeeId));
    } catch (err) {
      console.error(err);
      alert("Failed to delete employee.");
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <BranchNavbar />

      {/* Layout */}
      <div className="flex flex-1 overflow-hidden">
        <BranchDashboard />

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Employee List
          </h1>

          {loading && <p>Loading employees...</p>}
          {error && <p className="text-red-600">{error}</p>}

          {!loading && employees.length === 0 && <p>No employees found.</p>}

          {!loading && employees.length > 0 && (
            <table className="w-full border-collapse bg-white rounded-lg shadow">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="p-3 border">Name</th>
                  <th className="p-3 border">Email</th>
                  <th className="p-3 border">Phone</th>
                  <th className="p-3 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e) => (
                  <tr key={e.id} className="hover:bg-gray-50">
                    <td className="p-3 border">{e.name}</td>
                    <td className="p-3 border">{e.email}</td>
                    <td className="p-3 border">{e.phone}</td>
                    <td className="p-3 border">
                      <button
                        onClick={() => handleDelete(e.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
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

export default BranchEmployeeList;
