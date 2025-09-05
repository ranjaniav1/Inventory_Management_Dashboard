"use client";

import SidebarTab from "./SidebarTab";
import SidebarToggleButton from "./SidebarToggleButton";
import SidebarNav from "./SidebarNav";

import {
  Grid, Users, UserCheck, Settings, Box, Layers,
  Clipboard, CreditCard, BarChart2, ShoppingCart
} from "lucide-react";
import { useSidebar } from "@/app/context/SidebarContext";

const tabs = [
  { name: "Dashboard", href: "/", icon: <Grid /> },
  // { name: "Users & Roles", href: "/dashboard/user", icon: <Users /> },
  { name: "Categories", href: "/categories", icon: <Layers /> },
  { name: "Suppliers", href: "/suppliers", icon: <Users /> },
  { name: "Products", href: "/products", icon: <Box /> },
  { name: "Customers", href: "/customers", icon: <UserCheck /> },
  { name: "Orders", href: "/orders", icon: <Clipboard /> },
  // { name: "Purchases", href: "/dashboard/purchases", icon: <ShoppingCart /> },
  // { name: "Stock / Inventory", href: "/dashboard/inventory", icon: <Box /> },
  // { name: "Expenses", href: "/dashboard/expenses", icon: <CreditCard /> },
  // { name: "Reports", href: "/dashboard/reports", icon: <BarChart2 /> },
  { name: "Business Settings", href: "/settings", icon: <Settings /> },
];


export default function Sidebar() {
  const { collapsed, toggleCollapsed } = useSidebar();

  return (
    <div
      className={`h-screen  flex flex-col  border-r shadow-md transition-all duration-300 bg-[var(--sidebar)]
    ${collapsed ? "w-16" : "w-64"}`}
    >

      {/* Top Navigation */}
      <SidebarNav collapsed={collapsed} toggleCollapsed={toggleCollapsed} />

      {/* Tabs */}
      <nav className="flex-1  flex flex-col">
        {tabs.map((tab) => (
          <SidebarTab key={tab.name} href={tab.href} icon={tab.icon} name={tab.name} collapsed={collapsed} />
        ))}
      </nav>



    </div>
  );
}
