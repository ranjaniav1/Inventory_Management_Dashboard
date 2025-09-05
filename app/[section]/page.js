"use client";
import { useCallback, useEffect, useState } from "react";
import { getCustomers } from "@/services/customers";
import { tableConfigs } from "@/components/common/tableConfig";
import { useParams } from "next/navigation";
import CustomTable from "@/components/common/CustomTable";
import Breadcrumbs from "@/components/common/CusromBreadcrumps";
import { getProducts } from "@/services/product";
import { getSuppliers } from "@/services/suppliers";
import { getOrders } from "@/services/Order";
import { getCategories } from "@/services/category";
import { Download, FileUp, Plus } from "lucide-react";
import AddSectionDialog from "@/components/dialog/AddSectionDialog";
import { deleteApis, getApis } from "@/services";

export default function SectionPage({ params }) {
  const { section } = useParams();
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchData = useCallback(async () => {
    try {
      const apiFn = getApis[section];
      if (!apiFn) return;

      const res = await apiFn({ page, limit: 10 });
      const results = res?.results || res?.data || [];
      setData(results);
      setTotalPages(res?.totalPages || 1);
    } catch (error) {
      console.error(`Error fetching ${section}:`, error);
      setData([]);
      setTotalPages(1);
    }
  }, [section, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (row) => {
    try {
      const apiFn = deleteApis[section];
      if (!apiFn) return;

      await apiFn(row._id); // assuming `_id` is your primary key
      await fetchData(); // ✅ refresh after delete
    } catch (error) {
      console.error(`Error deleting ${section}:`, error);
    }
  };


  const crumbs = [
    { label: "Home", href: "/" },
    { label: section.charAt(0).toUpperCase() + section.slice(1) },
  ];
  const refresh = () => {
    // re-fetch after add
    setPage(1);
  };
  return (
    <div className="p-6">
      <Breadcrumbs
        title={`Create and Manage ${section}`}
        items={crumbs}
        actions={[
          {
            label: "Import",
            icon: <Download size={16} />,
            onClick: () => console.log("Import clicked"),
            variant: "secondary",
          },
          {
            label: "Export",
            icon: <FileUp size={16} />,
            onClick: () => console.log("Export clicked"),
            variant: "outline",
          },
          {
            label: "Add to " + section, icon: <Plus size={16} />, onClick: () => {
              <AddSectionDialog
                key="add-dialog"
                section={section}
                onCreated={refresh}
              />
            },
          },

        ]}
      />

      <CustomTable
        data={data}
        headings={tableConfigs[section]?.headings || []}
        onEdit={(row) => console.log("Edit:", row)}
        onDelete={handleDelete}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        section={section}
      />
    </div>
  );
}
