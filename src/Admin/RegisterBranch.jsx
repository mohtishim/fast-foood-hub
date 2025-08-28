import { useState } from "react";
import { Button } from "flowbite-react";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import { Dashboard } from "../AdminComponents/Dashboard";
import BackButton from "../Components/BackButton/BackButton";

import { auth, db } from "../Config/Config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";

const RegisterBranch = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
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

    try {
      // 1. Create Branch Manager user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;

      // 2. Save branch details in Firestore
      await addDoc(collection(db, "branches"), {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        address: formData.address,
        phone: formData.phone,
        createdAt: new Date(),
      });

      alert("Branch Registered Successfully ✅");

      setFormData({
        name: "",
        email: "",
        address: "",
        phone: "",
        password: "",
      });
    } catch (error) {
      console.error("Error registering branch:", error);
      alert(error.message);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Navbar */}
      <AdminNavbar />

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 bg-white shadow-md border-r">
          <Dashboard />
        </aside>

        <main className="flex-1 p-6 flex flex-col items-center justify-center overflow-y-auto">
          <BackButton />
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Register New Branch</h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-lg shadow-md w-96"
          >
            <input
              type="text"
              name="name"
              placeholder="Branch Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 mb-4 border rounded"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Branch Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 mb-4 border rounded"
              required
            />

            <input
              type="text"
              name="address"
              placeholder="Branch Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-2 mb-4 border rounded"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Branch Phone"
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
              Register
            </Button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default RegisterBranch;
