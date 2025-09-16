"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import DynamicForm from "../common/CustomForm";
import { tableConfigs } from "../common/tableConfig";
import { createApis, getApis, updateApis } from "@/services";
import { useSearchParams } from "next/navigation";

export default function AddSectionForm({
  section,
  onCreated,
  onCancel,
  initialData = null,
}) {
  const searchParams = useSearchParams();
  const urlType = searchParams.get("type");
  console.log(urlType)
  const [formFields, setFormFields] = useState([]);
  const [orderType, setOrderType] = useState(initialData?.type || urlType);

  const loadOptions = async () => {
    let fields = tableConfigs[section]?.formFields || [];

    if (section === "products") {
      try {
        const [categoriesRes, suppliersRes] = await Promise.all([
          getApis.categories({ page: 1, limit: 100 }),
          getApis.suppliers({ page: 1, limit: 100 }),
        ]);

        const categories = categoriesRes?.results || [];
        const suppliers = suppliersRes?.results || [];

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
      const [customers, suppliers, products] = await Promise.all([
        getApis.customers({ page: 1, limit: 100 }),
        getApis.suppliers({ page: 1, limit: 100 }),
        getApis.products({ page: 1, limit: 100 }),
      ]);

      const customerRes = customers?.results || [];
      const suppliersRes = suppliers?.results || [];
      const productRes = products?.results || [];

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
