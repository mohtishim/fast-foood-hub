"use client";

import {
  Sidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
} from "flowbite-react";
import {
  HiChartPie,
  HiClipboardList,
  HiOfficeBuilding,
  HiShoppingBag,
  HiTag,
  HiUsers,
} from "react-icons/hi";
import { Link } from "react-router-dom";

export function Dashboard() {
  return (
    <Sidebar aria-label="Sidebar with logo branding example">
      <SidebarItems>
        <SidebarItemGroup>
          <SidebarItem as={Link} to="/admin" icon={HiChartPie}>
            Dashboard
          </SidebarItem>

          <SidebarItem as={Link} to="/admin/branch-management" icon={HiOfficeBuilding}>
            Branch Management
          </SidebarItem>

          <SidebarItem as={Link} to="/admin/product-management" icon={HiShoppingBag}>
            Product Management
          </SidebarItem>

          <SidebarItem as={Link} to="/admin/inventory-management" icon={HiClipboardList}>
            Inventory Management
          </SidebarItem>

          <SidebarItem as={Link} to="/admin/employee-list" icon={HiUsers}>
            Employee List
          </SidebarItem>

          <SidebarItem as={Link} to="/admin/offers-discounts" icon={HiTag}>
            Offers & Discounts
          </SidebarItem>
        </SidebarItemGroup>
      </SidebarItems>
    </Sidebar>
  );
}
