"use client";
import { useEffect, useState } from "react";
import { getCustomers } from "@/services/customers";
import { tableConfigs } from "@/components/common/tableConfig";
import { useParams } from "next/navigation";
import CustomTable from "@/components/common/CustomTable";
import Breadcrumbs from "@/components/common/CusromBreadcrumps";
import { getProducts } from "@/services/product";
import { getSuppliers } from "@/services/suppliers";
import { getOrders } from "@/services/Order";
import { getCategories } from "@/services/category";

export default function SectionPage({ params }) {
  const { section } = useParams();
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchData() {
      try {
        let res;

        switch (section) {
          case "customers":
            res = await getCustomers({ page, limit: 10 });
            setData(res?.results || []);
            setTotalPages(res?.totalPages || 1);
            break;

          case "products":
            res = await getProducts({ page, limit: 10 });
            setData(res?.results || []);
            setTotalPages(res?.totalPages || 1);
            break;

          case "suppliers":
            res = await getSuppliers({ page, limit: 10 });
            setData(res?.results || []);
            setTotalPages(res?.totalPages || 1);
            break;

          case "orders":
            res = await getOrders({ page, limit: 10 });
            console.log(res)
            // ✅ API gives "data": [...]
            setData(res || []);
            setTotalPages(res?.totalPages || 1);
            break;

          case "categories":
            res = await getCategories({ page, limit: 10 });
            setData(res?.results || []);
            setTotalPages(res?.totalPages || 1);
            break;

          default:
            setData([]);
            setTotalPages(1);
        }
      } catch (error) {
        console.error(`Error fetching ${section}:`, error);
        setData([]);
        setTotalPages(1);
      }
    }

    fetchData();
  }, [section, page]);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: section.charAt(0).toUpperCase() + section.slice(1) },
  ];

  return (
    <div className="p-6">
      <Breadcrumbs title={`Create and Manage ${section}`} items={crumbs} />
      <CustomTable
        data={data}
        headings={tableConfigs[section]?.headings || []}
        onEdit={(row) => console.log("Edit:", row)}
        onDelete={(row) => console.log("Delete:", row)}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        section={section}
      />
    </div>
  );
}
