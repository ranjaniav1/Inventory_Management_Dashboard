"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PlusCircle, Trash2 } from "lucide-react";

export default function DynamicForm({ formFields = [], initialValues = {}, onSubmit }) {
  const [formData, setFormData] = useState(() => {
    const normalized = {};
    for (const key in initialValues) {
      const val = initialValues[key];
      if (key === "customer_id" && val?._id) normalized[key] = val._id;
      else if (key === "supplier_id" && val?._id) normalized[key] = val._id;
      else if (key === "items" && Array.isArray(val))
        normalized[key] = val.map(p => ({ product_id: p.product?._id || p.product_id, quantity: p.quantity }));
      else normalized[key] = val;
    }
    return normalized;
  });

  const handleChange = (name, value) => setFormData(prev => ({ ...prev, [name]: value }));

  const addProductRow = () => {
    setFormData(prev => ({ ...prev, items: [...(prev.items || []), { product_id: "", quantity: 1 }] }));
  };

  const removeProductRow = (index) => {
    setFormData(prev => ({ ...prev, items: prev.items.filter((_, i) => i !== index) }));
  };

  const handleProductChange = (index, key, value) => {
    setFormData(prev => {
      const updated = [...(prev.items || [])];
      updated[index][key] = key === "quantity" ? Number(value) : value;
      return { ...prev, items: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-[var(--card)] text-[var(--card-foreground)] p-6 rounded-xl shadow-md border border-[var(--card-border)]"
    >
      {/* Dynamic Fields */}
      {formFields.map((field) => {
        if (field.showIf && !field.showIf(formData)) return null;

        return (
          <div key={field.name} className="flex flex-col space-y-2">
            <Label
              htmlFor={field.name}
              className="text-sm font-medium text-[var(--muted-foreground)]"
            >
              {field.label}
            </Label>

            {field.type === "multiProduct" ? (
              <div className="flex flex-col gap-3 border border-[var(--border)] rounded-lg p-4 bg-[var(--muted)]">
                {formData.items?.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-3 items-center bg-[var(--input-bg)] p-3 rounded-lg shadow-sm border border-[var(--input-border)]"
                  >
                    <Select
                      value={item.product_id || ""}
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
                      value={item.quantity}
                      onChange={(e) =>
                        handleProductChange(i, "quantity", e.target.value)
                      }
                      placeholder="Qty"
                      className="w-24"
                    />

                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      onClick={() => removeProductRow(i)}
                      className="rounded-full"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  onClick={addProductRow}
                  variant="outline"
                  className="flex items-center gap-2 border-dashed border-[var(--border)] text-[var(--primary)] hover:bg-[var(--primary)]/10"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Product
                </Button>
              </div>
            ) : field.type === "select" ? (
              <Select
                value={formData[field.name] || ""}
                onValueChange={(val) => handleChange(field.name, val)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={`Select ${field.label}`} />
                </SelectTrigger>
                <SelectContent>
                  {field.options?.map((opt) =>
                    typeof opt === "string" ? (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ) : (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            ) : field.type === "textarea" ? (
              <Textarea
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                placeholder={`Enter ${field.label}`}
                className="rounded-lg bg-[var(--input-bg)] text-[var(--input-foreground)] border border-[var(--input-border)]"
              />
            ) : (
              <Input
                id={field.name}
                type={field.type}
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                placeholder={field.label}
                className="rounded-lg bg-[var(--input-bg)] text-[var(--input-foreground)] border border-[var(--input-border)]"
              />
            )}
          </div>
        );
      })}

      {/* Submit */}
      <Button
        type="submit"
        className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 rounded-lg py-2 font-medium shadow-md"
      >
        Submit
      </Button>
    </form>
  );
}
