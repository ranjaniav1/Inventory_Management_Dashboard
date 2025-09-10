"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import DynamicForm from "../common/CustomForm";
import { tableConfigs } from "../common/tableConfig";
import { createApis, getApis, updateApis } from "@/services";

export default function AddSectionForm({
  section,
  onCreated,
  onCancel,
  initialData = null,
}) {
  const [formFields, setFormFields] = useState([]);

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

    // if (section === "orders") {
    //   const [customers, suppliers, products] = await Promise.all([
    //     getApis("customers"),
    //     getApis("suppliers"),
    //     getApis("products")
    //   ]);

    //   fields = fields.map((f) =>
    //     f.name === "customer_id"
    //       ? { ...f, options: customers.results.map((c) => ({ label: c.name, value: c._id })) }
    //       : f.name === "supplier_id"
    //         ? { ...f, options: suppliers.data.map((s) => ({ label: s.name, value: s._id })) }
    //         : f.name === "items"
    //           ? { ...f, options: products.data.map((p) => ({ label: p.name, value: p._id })) }
    //           : f
    //   );
    // }


    setFormFields(fields);
  };
  useEffect(() => {

    loadOptions();
  }, [section]);

  const handleSubmit = async (data) => {
    try {
      if (section === "orders" && !data.items?.length) {
        toast.error("Order must have at least one item");
        return;
      }

      if (initialData?._id) {
        await updateApis[section](initialData._id, data);
        toast.success("Updated successfully");
      } else {
        await createApis[section](data);
        toast.success("Created successfully");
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
      } />
  );
}
