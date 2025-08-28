import React from "react";
import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import BranchNavbar from "../BranchComponents/BranchNavbar";
import BranchDashboard from "../BranchComponents/BranchDashboard";


const EmployeeManagement = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Navbar */}
      <BranchNavbar />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <BranchDashboard />

        {/* Right Content */}
        <main className="flex-1 p-6 flex flex-col items-center justify-center overflow-y-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Employee Management
          </h1>

          <div className="flex space-x-6">
            {/* Button 1: Add Employee */}
            <Button
              color="blue"
              size="lg"
              className="shadow-md hover:shadow-lg transition-shadow"
              onClick={() => navigate("/branch/add-employees")}
            >
              Add Employee
            </Button>

            {/* Button 2: View Employee List */}
            <Button
              color="gray"
              size="lg"
              className="shadow-md hover:shadow-lg transition-shadow"
              onClick={() => navigate("/branch/employees-list")}
            >
              View Employees
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EmployeeManagement;
