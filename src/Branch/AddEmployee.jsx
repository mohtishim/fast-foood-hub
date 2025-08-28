import React, { useState } from "react";
import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import BranchNavbar from "../BranchComponents/BranchNavbar";

import { auth, db } from "../Config/Config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";
import BranchDashboard from "../BranchComponents/BranchDashboard";

const AddEmployee = () => {
  const navigate = useNavigate();
  const branchId = localStorage.getItem("branchId"); // branch manager's branch id

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!branchId) {
      alert("Branch not found. Cannot add employee.");
      return;
    }

    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;

      // 2. Save employee under this branch
      await addDoc(collection(db, `branches/${branchId}/employees`), {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        createdAt: new Date(),
      });

      alert("✅ Employee added successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
      });

      // Redirect to employee list
      navigate("/branch/employees-list");
    } catch (error) {
      console.error("Error adding employee:", error);
      alert(error.message);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <BranchNavbar />

      <div className="flex flex-1 overflow-hidden">
        <BranchDashboard />

        <main className="flex-1 p-6 flex flex-col items-center justify-center overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Add Employee</h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-lg shadow-md w-96"
          >
            <input
              type="text"
              name="name"
              placeholder="Employee Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 mb-4 border rounded"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Employee Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 mb-4 border rounded"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Employee Phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-2 mb-4 border rounded"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-2 mb-6 border rounded"
              required
            />

            <Button
              type="submit"
              color="blue"
              className="w-full bg-blue-600 hover:bg-blue-700 transition"
            >
              Add Employee
            </Button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AddEmployee;
