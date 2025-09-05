"use client";

import Breadcrumbs from "@/components/common/CusromBreadcrumps";
import CustomTable from "@/components/common/CustomTable";
import { useState } from "react";
export default function SectionPage({ params }) {
    const { section } = params;

    // Example mock data — in real app, fetch from API based on section
    const [data, setData] = useState([
        { id: 1, name: "Product A", status: "Active", createdAt: "2025-09-01" },
        { id: 2, name: "Product B", status: "Inactive", createdAt: "2025-09-03" },
    ]);

    const handleEdit = (row) => {
        console.log("Edit clicked:", row);
        // open modal or redirect
    };

    const handleDelete = (row) => {
        console.log("Delete clicked:", row);
        setData((prev) => prev.filter((item) => item.id !== row.id));
    };

    const crumbs = [
        { label: "Home", href: "/" },
        { label: section.charAt(0).toUpperCase() + section.slice(1) },
    ];

    return (
        <div className="space-y-6">
            <Breadcrumbs items={crumbs} title={`Create and Manage ${section}`} />

            <CustomTable data={data} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
    );
}
