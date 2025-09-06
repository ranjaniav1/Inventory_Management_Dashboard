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
  const [formData, setFormData] = useState(initialValues);
  const [productInput, setProductInput] = useState("");

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleAddProduct = () => {
    if (productInput.trim()) {
      const existing = formData.products_name || [];
      handleChange("products_name", [...existing, productInput.trim()]);
      setProductInput("");
    }
  };

  const handleRemoveProduct = (index) => {
    const updated = [...formData.products_name];
    updated.splice(index, 1);
    handleChange("products_name", updated);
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
          {/* 🔹 Multi-product field */}
          {field.name === "products_name" ? (
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap gap-2">
                {(formData.products_name || []).map((p, i) => (
                  <span key={i} className="badge badge-outline flex items-center gap-1">
                    {p}
                    <button
                      type="button"
                      className="text-red-500"
                      onClick={() => handleRemoveProduct(i)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  id="products_name"
                  placeholder="Type product and press Add"
                  value={productInput}
                  onChange={(e) => setProductInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddProduct())}
                />
                <Button type="button" onClick={handleAddProduct}>
                  Add
                </Button>
              </div>
            </div>) :
            field.type === "text" ||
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
                value={formData[field.name] || ""}
                onValueChange={(value) => handleChange(field.name, value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={`Select ${field.label}`} />
                </SelectTrigger>

                {/* 🔹 Supports string OR { value, label } options */}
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
