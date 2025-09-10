"use client";
import { useCallback, useEffect, useState } from "react";
import { tableConfigs } from "@/components/common/tableConfig";
import { useParams, useRouter } from "next/navigation";
import CustomTable from "@/components/common/CustomTable";
import Breadcrumbs from "@/components/common/CusromBreadcrumps";
import { Download, FileUp, Plus } from "lucide-react";
import AddSectionDialog from "@/components/dialog/AddSectionDialog";
import { deleteApis, getApis } from "@/services";
import AddProductForm from "@/components/ProductForm";

export default function SectionPage({ params }) {
  const { section } = useParams();
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showDialog, setShowDialog] = useState(false);
  const [showForm, setShowForm] = useState(false); // ⬅️ for products route
  const [editData, setEditData] = useState(null);  // ⬅️ store row for editing

  const fetchData = useCallback(async () => {
    try {
      const apiFn = getApis[section];
      if (!apiFn) return;

      const res = await apiFn({ page, limit: 10 });
      // const results = res?.results || res?.data || [];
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


  const crumbs = [
    { label: "Home", href: "/" },
    { label: section.charAt(0).toUpperCase() + section.slice(1) },
  ];

  return (
    <div className="p-6 space-y-6">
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
            variant: "secondary",
          },
          {
            label: section === "products" ? "Add Product" : "Add to " + section,
            icon: <Plus size={16} />,
            onClick: () => {
              setEditData(null)
              if (section === "products" ) {
                setShowForm(true)
              } else {
                // Open dialog for other sections
                setShowDialog(true);
              }
            },
            variant: "destructive",
          },

        ]}
      />

      {/* 🔹 If Products → show form or table */}
      {section === "products" && showForm ? (
        <AddProductForm
          initialData={editData}
          onSuccess={async () => {
            await fetchData();
            setShowForm(false);
            setEditData(null)
          }}
          onCancel={() => {
            setShowForm(false)
            setEditData(null)
          }
          }
        />
      ) : (
        <CustomTable
          data={data}
          headings={tableConfigs[section]?.headings || []}
          onEdit={(row) => {
            setEditData(row);
            if (section === "products") {
              setShowForm(true);
            } else {
              setShowDialog(true);
            }
          }} onDelete={handleDelete}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          section={section}
        />
      )}

      {/* 🔹 Dialog for non-products */}
      {showDialog && section !== "products" && (
        <AddSectionDialog
          initialData={showDialog.row}
          section={section}
          onCreated={async () => {
            await fetchData();
            setShowDialog(false);
            setEditData(null);
          }}
          onClose={() => {
            setShowDialog(false);
            setEditData(null);
          }}
        />
      )}
    </div>
  );
}
