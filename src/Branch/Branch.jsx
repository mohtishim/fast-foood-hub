import React from "react";
import  BranchDashboard  from "../BranchComponents/BranchDashboard";
import BranchNavbar from "../BranchComponents/BranchNavbar";

const Branch = () => {
  return (
    <div>
      <BranchNavbar />
      <BranchDashboard />
    </div>
  );
};

export default Branch;
