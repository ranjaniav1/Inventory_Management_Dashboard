"use client";
import { useCallback, useEffect, useState } from "react";
import { tableConfigs } from "@/components/common/tableConfig";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import CustomTable from "@/components/common/CustomTable";
import Breadcrumbs from "@/components/common/CusromBreadcrumps";
import { Download, FileUp, Plus } from "lucide-react";
import { deleteApis, getApis } from "@/services";
import AddSectionForm from "@/components/dialog/AddSectionDialog";

export default function SectionPage({ params }) {
  const { section } = useParams();
  const searchParams = useSearchParams();
  const type = searchParams.get("type"); // 👈 now defined

  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showForm, setShowForm] = useState(false); // ⬅️ for products route
  const [editData, setEditData] = useState(null);  // ⬅️ store row for editing

  const fetchData = useCallback(async () => {
    try {
      const apiFn = getApis[section];
      if (!apiFn) return;

      const res = await apiFn({ page, limit: 10 });
      const results = Array.isArray(res) ? res : res?.results || res?.data || [];

      setData(results);
      setTotalPages(Array.isArray(res) ? 1 : res?.totalPages || 1);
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

  // 👇 Better title handling
  const pageTitle =
    section === "orders"
      ? type === "sale"
        ? "Manage Sale Invoices"
        : type === "purchase"
          ? "Manage Purchase Invoices"
          : "Manage Orders"
      : `Create and Manage ${section}`;

  const crumbs = [
    { label: "Home", href: "/" },
    { label: section.charAt(0).toUpperCase() + section.slice(1), href: `/${section}` },
    ...(type
      ? [
        {
          label:
            type === "sale"
              ? "Sale Invoice"
              : type === "purchase"
                ? "Purchase Invoice"
                : "History",
        },
      ]
      : []),
  ];


  return (
    <div className="p-6 space-y-6">
      <Breadcrumbs
        title={pageTitle}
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
            variant: "secondary",
          },
          {
            label:
              section === "orders"
                ? type === "sale"
                  ? "Create Sale Invoice"
                  : type === "purchase"
                    ? "Create Purchase Invoice"
                    : "Create Order"
                : section === "products"
                  ? "Add Product"
                  : "Add to " + section,
            icon: <Plus size={16} />,
            onClick: () => {
              setEditData(null);
              setShowForm(true);
            },
            variant: "destructive",
          },

        ]}
      />

      {showForm ? (
        <AddSectionForm
          section={section}
          initialData={editData}
          onCreated={async () => {
            await fetchData();
            setShowForm(false);
            setEditData(null);
          }}
          onCancel={() => {
            setShowForm(false);
            setEditData(null);
          }}
        />
      ) : (
        <CustomTable
          headings={tableConfigs[section]?.headings || []}
          data={data}
          section={section}
          onAdd={() => {
            setEditData(null);
            setShowForm(true);
          }}
          onEdit={(row) => {
            setEditData(row);
            setShowForm(true);
          }}
          onDelete={handleDelete}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
