"use client";

import { toast } from "react-hot-toast";
import CustomDialog from "../common/CustomDialog";
import DynamicForm from "../common/CustomForm";
import { createApis, getApis, updateApis } from "@/services";
import { tableConfigs } from "../common/tableConfig";
import { useEffect, useState } from "react";

export default function AddSectionDialog({ section, onCreated, onClose, initialData = null }) {
  const config = tableConfigs[section];
  const [formFields, setFormFields] = useState(config?.formFields || []);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const isEdit = Boolean(initialData)

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        if (section === "products") {
          const [categoriesRes, suppliersRes] = await Promise.all([
            getApis.categories({ limit: 100 }),
            getApis.suppliers({ limit: 100 }),
          ]);

          const categories = categoriesRes?.results?.map(cat => ({
            value: cat._id,
            label: cat.name,
          })) || [];

          const allSuppliers = suppliersRes?.results || [];

          setFormFields(prev =>
            prev.map(f => (f.name === "category" ? { ...f, options: categories } : f))
          );

          setSuppliers(allSuppliers);
        }

        if (section === "orders") {
          const [productsRes, customersRes] = await Promise.all([
            getApis.products({ limit: 100 }),
            getApis.customers({ limit: 100 }),
          ]);

          const productsOptions = productsRes.results.map(p => ({
            value: p._id,
            label: p.name,
          }));

          const customersOptions = customersRes.results.map(c => ({
            value: c._id,
            label: c.name,
          }));

          setProducts(productsOptions);
          setCustomers(customersOptions);

          setFormFields(prev =>
            prev.map(f => {
              if (f.name === "products") return { ...f, options: productsOptions };
              if (f.name === "customer_id") return { ...f, options: customersOptions };
              return f;
            })
          );
        }
      } catch (err) {
        console.error("Error fetching options:", err);
      }
    };

    fetchOptions();
  }, [section]);

  const handleSubmit = async (data) => {
    try {
      if (section === "products") {
        if (!data.name || !data.category) {
          toast.error("Product Name and Category are required");
          return;
        }
        // Auto-assign supplier based on product name
        const supplier = suppliers.find(sup => sup.products_name.includes(data.name));
        if (supplier) data.supplier = supplier._id;
      }

      if (section === "orders") {
        if (!data.customer_id || !data.products?.length) {
          toast.error("Customer and products are required");
          return;
        }

        // Prepare payload
        const payload = {
          customer_id: data.customer_id,
          products: data.products.map(p => ({
            product_id: p.product_id,
            quantity: p.quantity,
          })),
          status: data.status || "pending",
        };

        if (isEdit) {
          await updateApis.orders(initialData._id, payload);
          toast.success("Order updated successfully");
        } else {
          await createApis.orders(payload);
          toast.success("Order created successfully");
        }
        onCreated?.();
        onClose?.();
        return;
      }



      if (isEdit) {
        await updateApis[section](initialData._id, data);
        toast.success(`${section.slice(0, -1)} updated successfully`);
      } else {
        await createApis[section](data);
        toast.success(`${section.slice(0, -1)} created successfully`);
      }
      onCreated?.();
      onClose?.();
    } catch (err) {
      console.error(err);
      toast.error("Failed to create record");
    }
  };

  return (
    <CustomDialog open={true} onOpenChange={onClose} title={`${isEdit ? "Edit" : "Add New"} ${section.slice(0, -1)}`}
    >
      <DynamicForm formFields={formFields} onSubmit={handleSubmit} initialValues={initialData || {}} />
    </CustomDialog>
  );
}
