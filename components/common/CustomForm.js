"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function DynamicForm({ formFields = [], initialValues = {}, onSubmit }) {
  // 🔹 Normalize initial values (customer_id → _id, products → _id + qty)
  const [formData, setFormData] = useState(() => {
    const cleanValues = {};

    for (const key in initialValues) {
      const val = initialValues[key];

      if (val === "") {
        cleanValues[key] = undefined;
      }
      else if (key === "customer_id" && typeof val === "object" && val._id) {
        cleanValues[key] = val._id;
      }
      // normalize category object → _id
      else if (key === "category" && typeof val === "object" && val._id) {
        cleanValues[key] = val._id;
      }
      // products array contains nested objects
      else if (key === "products" && Array.isArray(val)) {
        cleanValues[key] = val.map((p) => ({
          product_id:
            typeof p.product_id === "object" ? p.product_id._id : p.product_id,
          quantity: p.quantity,
        }));
      } else {
        cleanValues[key] = val;
      }
    }

    console.log("🔹 Normalized initialValues:", cleanValues);
    return cleanValues;
  });

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Multi-product handlers
  const addProductRow = () => {
    setFormData((prev) => ({
      ...prev,
      products: [...(prev.products || []), { product_id: "", quantity: 1 }],
    }));
  };

  const removeProductRow = (index) => {
    setFormData((prev) => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index),
    }));
  };

  const handleProductChange = (index, key, value) => {
    setFormData((prev) => {
      const updated = [...(prev.products || [])];
      updated[index][key] = key === "quantity" ? Number(value) : value;
      return { ...prev, products: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formFields.map((field) => (
        <div key={field.name} className="flex flex-col space-y-1">
          <Label htmlFor={field.name}>{field.label}</Label>

          {/* 🔹 Multi-product select */}
          {field.type === "multiProduct" ? (
            <div className="flex flex-col gap-2 border p-2 rounded">
              {formData.products?.map((p, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <Select
                    value={p.product_id ?? undefined}
                    onValueChange={(val) =>
                      handleProductChange(i, "product_id", val)
                    }
                    className="flex-1"
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Product" />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options?.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    type="number"
                    min={1}
                    value={p.quantity}
                    onChange={(e) =>
                      handleProductChange(i, "quantity", e.target.value)
                    }
                    placeholder="Qty"
                    className="w-20"
                  />

                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => removeProductRow(i)}
                  >
                    Remove
                  </Button>
                </div>
              ))}

              <Button type="button" onClick={addProductRow} className="mt-2">
                Add Product
              </Button>
            </div>
          ) : field.type === "text" ||
            field.type === "number" ||
            field.type === "email" ||
            field.type === "tel" ? (
            <Input
              id={field.name}
              type={field.type}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
              placeholder={field.label}
            />
          ) : field.type === "textarea" ? (
            <Textarea
              id={field.name}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
              placeholder={field.label}
            />
          ) : field.type === "select" ? (
            <Select
              value={formData[field.name] || undefined}
              onValueChange={(value) => {
                console.log("🔹 Changed Select:", field.name, value);
                handleChange(field.name, value);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${field.label}`} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((opt) =>
                  typeof opt === "string" ? (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ) : (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
          ) : null}
        </div>
      ))}

      <Button type="submit" className="w-full">
        Submit
      </Button>
    </form>
  );
}
