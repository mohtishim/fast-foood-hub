// src/Admin/EmployeeList.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../Config/Config";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all employees from all branches
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const branchesSnap = await getDocs(collection(db, "branches"));
      const allEmployees = [];

      for (const branchDoc of branchesSnap.docs) {
        const branchId = branchDoc.id;
        const branchData = branchDoc.data();
        const employeesSnap = await getDocs(collection(db, `branches/${branchId}/employees`));

        employeesSnap.docs.forEach((empDoc) => {
          allEmployees.push({
            id: empDoc.id,
            branchId,
            branchName: branchData.name,
            ...empDoc.data(),
          });
        });
      }

      setEmployees(allEmployees);
    } catch (err) {
      console.error("Error fetching employees:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Delete employee
  const handleDelete = async (branchId, empId) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await deleteDoc(doc(db, `branches/${branchId}/employees`, empId));
      setEmployees((prev) => prev.filter((e) => e.id !== empId));
    } catch (err) {
      console.error("Error deleting employee:", err);
      alert("Failed to delete employee");
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <AdminNavbar />

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 bg-white shadow-md border-r">
          <Dashboard />
        </aside>

        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            All Employees
          </h1>

          {loading ? (
            <p>Loading employees…</p>
          ) : employees.length === 0 ? (
            <p className="text-gray-500">No employees found.</p>
          ) : (
            <table className="w-full border-collapse bg-white rounded-lg shadow">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="p-3 border">Name</th>
                  <th className="p-3 border">Email</th>
                  <th className="p-3 border">Phone</th>
                  <th className="p-3 border">Branch</th>
                  <th className="p-3 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50">
                    <td className="p-3 border font-medium">{emp.name}</td>
                    <td className="p-3 border">{emp.email}</td>
                    <td className="p-3 border">{emp.phone || "-"}</td>
                    <td className="p-3 border">{emp.branchName || "-"}</td>
                    <td className="p-3 border">
                      <button
                        onClick={() => handleDelete(emp.branchId, emp.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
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

export default EmployeeList;
