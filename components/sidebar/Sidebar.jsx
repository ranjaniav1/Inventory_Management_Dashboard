"use client";

import { useState } from "react";
import SidebarTab from "./SidebarTab";
import SidebarNav from "./SidebarNav";
import {
  Grid,
  Users,
  UserCheck,
  Settings,
  Box,
  Layers,
  Clipboard,
  BarChart2,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useSidebar } from "@/app/context/SidebarContext";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { name: "Dashboard", href: "/", icon: <Grid /> },
  { name: "Products", href: "/products", icon: <Box /> },
  { name: "Categories", href: "/categories", icon: <Layers /> },
  {
    name: "Orders",
    href: "/orders",
    icon: <Clipboard />,
    // subTabs: [
    //   { name: "Sale Invoice", href: "/orders/sale-invoice" },
    //   { name: "Purchase Invoice", href: "/orders/purchase-invoice" },
    //   { name: "Order/Invoice History", href: "/orders/history" },
    // ],
  },
  { name: "Customers", href: "/customers", icon: <UserCheck /> },
  { name: "Suppliers", href: "/suppliers", icon: <Users /> },
  {
    name: "Reports",
    href: "/dashboard/reports",
    icon: <BarChart2 />,
    subTabs: [
      { name: "Sale", href: "/dashboard/reports/sale" },
      { name: "Purchase", href: "/dashboard/reports/purchase" },
      { name: "Stock/Inventory", href: "/dashboard/reports/stock" },
      { name: "Profit/Loss", href: "/dashboard/reports/profit-loss" },
      { name: "Tax/GST Report", href: "/dashboard/reports/tax" },
    ],
  },
  { name: "Business Settings", href: "/settings", icon: <Settings /> },
];

export default function Sidebar() {
  const { collapsed } = useSidebar();
  const [expandedTabs, setExpandedTabs] = useState([]);
  const pathname = usePathname();

  const handleToggleTab = (name) => {
    setExpandedTabs((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  return (
    <div
      className={`
        h-screen flex flex-col border-r border-[var(--sidebar-border)] shadow-md transition-all duration-300
        bg-[var(--sidebar)] ${collapsed ? "w-16" : "w-64"}
      `}
    >
      <SidebarNav collapsed={collapsed} />

      <nav className="flex-1 flex flex-col mt-2 overflow-y-auto">
        {tabs.map((tab) => {
          const hasSub = !!tab.subTabs;
          const isExpanded = expandedTabs.includes(tab.name);
          const isActive = pathname === tab.href;

          return (
            <div key={tab.name}>
              <SidebarTab
                href={tab.href}
                icon={tab.icon}
                name={tab.name}
                collapsed={collapsed}
                onClick={() => hasSub && handleToggleTab(tab.name)}
                subIcon={hasSub ? (isExpanded ? <ChevronDown /> : <ChevronRight />) : undefined}
                isActive={isActive}
              />

              {hasSub && isExpanded && !collapsed && (
                <div className="ml-8 mt-1 flex flex-col gap-1">
                  {tab.subTabs?.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      className={`
                        text-sm text-gray-400 hover:text-[var(--sidebar-accent-foreground)]
                        hover:bg-[var(--sidebar-accent)] px-3 py-1 rounded-md transition-colors
                        ${pathname === sub.href ? "bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)]" : ""}
                      `}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
