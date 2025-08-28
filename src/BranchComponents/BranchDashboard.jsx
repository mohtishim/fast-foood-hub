"use client";

import React from "react";
import { Outlet } from "react-router-dom";
import {
  Sidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
} from "flowbite-react";
import {
  HiChartPie,
  HiClipboardList,
  HiShoppingBag,
  HiUsers,
  HiStar,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const BranchDashboard = () => {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#f8fafc",
          height: "100vh",
          overflowY: "auto",
        }}
      >
        <Sidebar aria-label="Branch Dashboard Sidebar">
          <SidebarItems>
            <SidebarItemGroup>
              <SidebarItem as={Link} to="/branch" icon={HiChartPie}>
                Dashboard Summary
              </SidebarItem>
              <SidebarItem as={Link} to="/branch/products" icon={HiShoppingBag}>
                Product List
              </SidebarItem>
              <SidebarItem as={Link} to="/branch/inventory" icon={HiClipboardList}>
                Inventory Management
              </SidebarItem>
              <SidebarItem as={Link} to="/branch/employees" icon={HiUsers}>
                Employee Management
              </SidebarItem>
              <SidebarItem as={Link} to="/branch/reviews" icon={HiStar}>
                Customer Reviews
              </SidebarItem>
            </SidebarItemGroup>
          </SidebarItems>
        </Sidebar>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          padding: "20px",
          overflowY: "auto",
          height: "100vh",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default BranchDashboard;
