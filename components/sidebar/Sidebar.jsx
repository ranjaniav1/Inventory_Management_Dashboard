"use client";

import { useState } from "react";
import SidebarTab from "./SidebarTab";
import SidebarToggleButton from "./SidebarToggleButton";
import SidebarNav from "./SidebarNav";

import {
  Grid, Users, UserCheck, Settings, Box, Layers,
  Clipboard, CreditCard, BarChart2, ShoppingCart
} from "lucide-react";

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
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`  border-r shadow-md flex flex-col transition-all ${collapsed ? "w-20" : "w-64"}`}>
      {/* Top Navigation */}
      <SidebarNav collapsed={collapsed} setCollapsed={setCollapsed}/>

      {/* Tabs */}
      <nav className="flex-1 mt-3 flex flex-col gap-3">
        {tabs.map((tab) => (
          <SidebarTab key={tab.name} href={tab.href} icon={tab.icon} name={tab.name} collapsed={collapsed} />
        ))}
      </nav>
      <div className="p-2 border-t">

        <SidebarToggleButton collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>


    </div>
  );
}
