"use client";

import SidebarTab from "./SidebarTab";
import SidebarToggleButton from "./SidebarToggleButton";
import SidebarNav from "./SidebarNav";

import {
  Grid, Users, UserCheck, Settings, Box, Layers,
  Clipboard, CreditCard, BarChart2, ShoppingCart
} from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

const tabs = [
  { name: "Dashboard", href: "/dashboard", icon: <Grid /> },
  { name: "Users & Roles", href: "/dashboard/user", icon: <Users /> },
  { name: "Business Settings", href: "/dashboard/settings", icon: <Settings /> },
  { name: "Products", href: "/dashboard/products", icon: <Box /> },
  { name: "Categories", href: "/dashboard/categories", icon: <Layers /> },
  { name: "Orders", href: "/dashboard/orders", icon: <Clipboard /> },
  { name: "Purchases", href: "/dashboard/purchases", icon: <ShoppingCart /> },
  { name: "Stock / Inventory", href: "/dashboard/inventory", icon: <Box /> },
  { name: "Suppliers", href: "/dashboard/suppliers", icon: <Users /> },
  { name: "Customers", href: "/dashboard/customers", icon: <UserCheck /> },
  { name: "Expenses", href: "/dashboard/expenses", icon: <CreditCard /> },
  { name: "Reports", href: "/dashboard/reports", icon: <BarChart2 /> },
];


export default function Sidebar() {
  const { collapsed, toggleCollapsed } = useSidebar();

  return (
   <div
  className={`h-screen border-r shadow-md flex flex-col transition-all duration-300 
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
