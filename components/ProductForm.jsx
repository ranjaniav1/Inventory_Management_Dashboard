"use client";

import React, { useState, useEffect } from "react";
import { createApis, getApis, updateApis } from "@/services/index";
import toast from "react-hot-toast";
import CustomInput from "./common/CustomInpt";
import CustomButton from "./common/CustomButton";

const defaultForm = {
  name: "",
  category: "",
  supplier: "",
  opening_stock: "",
  current_stock: "",
  reorder_level: "",
  purchase_price: "",
 
  description: "",
  brand: "",

};

const AddProductForm = ({ initialData = null, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState(defaultForm);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Prefill when editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        ...defaultForm,
        ...initialData, // override defaults with edit data
      });
    } else {
      setFormData(defaultForm);
    }
  }, [initialData]);

  // Load dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, supRes] = await Promise.all([
          getApis.categories({ limit: 100 }),
          getApis.suppliers({ limit: 100 }),
        ]);
        const categories =
          catRes?.results?.map((cat) => ({
            value: cat._id,
            label: cat.name,
          })) || [];
        const allSuppliers =
          supRes?.results?.map((sup) => ({
            value: sup._id,
            label: sup.name,
          })) || [];

        setCategories(categories);
        setSuppliers(allSuppliers);
      } catch (error) {
        toast.error("Failed to load dropdown data");
      }
    };
    fetchData();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle checkbox
  const handleCheckbox = (checked) => {
    setFormData((prev) => ({
      ...prev,
      tax_applicable: checked,
      tax_rate: checked ? prev.tax_rate : 0,
    }));
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (initialData) {
        await updateApis.products(initialData._id, formData);
        toast.success("✅ Product updated successfully");
      } else {
        await createApis.products(formData);
        toast.success("✅ Product created successfully");
      }
      onSuccess?.(); // trigger parent refresh
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] shadow-md"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* Product Name */}
        <CustomInput
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Category */}
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="w-full rounded-md border border-[var(--card-border)] p-2"
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        {/* Supplier */}
        <select
          name="supplier"
          value={formData.supplier}
          onChange={handleChange}
          className="w-full rounded-md border border-[var(--card-border)] p-2"
        >
          <option value="">Select Supplier</option>
          {suppliers.map((sup) => (
            <option key={sup.value} value={sup.value}>
              {sup.label}
            </option>
          ))}
        </select>

       

        {/* Stocks */}
        <div className="grid grid-cols-3 gap-4">
          <CustomInput
            name="opening_stock"
            type="number"
            placeholder="Opening Stock"
            value={formData.opening_stock}
            onChange={handleChange}
          />
          <CustomInput
            name="current_stock"
            type="number"
            placeholder="Current Stock"
            value={formData.current_stock}
            onChange={handleChange}
          />
          <CustomInput
            name="reorder_level"
            type="number"
            placeholder="Reorder Level"
            value={formData.reorder_level}
            onChange={handleChange}
          />
        </div>

        {/* Purchase Price */}
        <CustomInput
          name="purchase_price"
          type="number"
          placeholder="Purchase Price"
          value={formData.purchase_price}
          onChange={handleChange}
          required
        />

       
        {/* Optional fields */}
        <CustomInput
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
        />
       
        <CustomInput
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      {/* Buttons */}
      <div className="flex justify-end gap-2 pt-6">
        <CustomButton
          label="Cancel"
          variant="outline"
          onClick={onCancel}
          type="button"
        />
        <CustomButton
          label={loading ? "Saving..." : initialData ? "Update" : "Create"}
          type="submit"
          disabled={loading}
        />
      </div>
    </form>
  );
};

export default AddProductForm;
