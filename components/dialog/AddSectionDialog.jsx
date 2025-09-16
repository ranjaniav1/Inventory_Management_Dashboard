"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import DynamicForm from "../common/CustomForm";
import { tableConfigs } from "../common/tableConfig";
import { createApis, getApis, updateApis } from "@/services";
import { useSearchParams } from "next/navigation";

// simple in-memory cache
const apiCache = {}

export default function AddSectionForm({
  section,
  onCreated,
  onCancel,
  initialData = null,
}) {
  const searchParams = useSearchParams();
  const urlType = searchParams.get("type");

  const [formFields, setFormFields] = useState([]);
  const [orderType, setOrderType] = useState(initialData?.type || urlType);

  const loadOptions = async () => {
    let fields = tableConfigs[section]?.formFields || [];

    const fetchWithCache = async (key, apiFunc) => {
      if (apiCache[key]) return apiCache[key];
      const res = await apiFunc({ page: 1, limit: 100 });
      apiCache[key] = res?.results || [];
      return apiCache[key];
    };


    if (section === "products") {
      try {
        const [categories, suppliers] = await Promise.all([
          fetchWithCache("categories", getApis.categories),
          fetchWithCache("suppliers", getApis.suppliers),
        ]);



        fields = fields.map((f) =>
          f.name === "category"
            ? {
              ...f,
              options: categories.map((c) => ({
                label: c.name,
                value: c._id,
              })),
            }
            : f.name === "supplier"
              ? {
                ...f,
                options: suppliers.map((s) => ({
                  label: s.name,
                  value: s._id,
                })),
              }
              : f
        );
      } catch (err) {
        console.error("Error loading categories/suppliers:", err);
        toast.error("Failed to load categories or suppliers");
      }
    }

    if (section === "orders") {
      const [customerRes, suppliersRes, productRes] = await Promise.all([
        fetchWithCache("customers", getApis.customers),
        fetchWithCache("suppliers", getApis.suppliers),
        fetchWithCache("products", getApis.products),
      ]);



      fields = fields
        .filter((f) => f.name != "type")
        .map((f) =>
          f.name === "customer_id"
            ? {
              ...f,
              options: customerRes.map((c) => ({ label: c.name, value: c._id })),
            }
            : f.name === "supplier_id"
              ? {
                ...f,
                options: suppliersRes.map((s) => ({ label: s.name, value: s._id })),
              }
              : f.name === "items"
                ? {
                  ...f,
                  type: "multiProduct",
                  options: productRes.map((p) => ({ label: p.name, value: p._id })),
                }
                : f
        );

      // filter based on order type
      fields = fields.filter((f) => {
        if (f.name === "customer_id" && orderType !== "sale") return false;
        if (f.name === "supplier_id" && orderType !== "purchase") return false;
        return true;
      });
    }




    setFormFields(fields);
  };
  useEffect(() => {

    loadOptions();
  }, [section, orderType]);

  const handleSubmit = async (data) => {
    try {
      if (section === "orders" && !data.items?.length) {
        toast.error("Order must have at least one item");
        return;
      }
      const finalData = {
        ...data,
        type: orderType || urlType, // prefer state, fallback url
        items: data.items?.map((item) => ({
          product_id: item.product, // 👈 rename for backend
          quantity: item.quantity,
          unit: item.unit,
          unit_price: item.unit_price,
          discount: item.discount,
        })),
      };

      if (initialData?._id) {
        await updateApis[section](initialData._id, finalData);
        toast.success("Updated successfully");
      } else {
        await createApis[section](finalData);
        toast.success(`${section} Created successfully`);
      }
      delete apiCache[section];
      onCreated();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  return (
    <DynamicForm
      formFields={formFields}
      onSubmit={handleSubmit}
      onCancel={onCancel}
      initialValues={
        initialData
          ? {
            ...initialData,
            category: initialData.category?._id || initialData.category,
            supplier: initialData.supplier?._id || initialData.supplier,
          }
          : null
      }
      onFieldChange={(name, value) => {
        if (name == "type") {
          setOrderType(value)
        }
      }} />
  );
}
