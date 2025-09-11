"use client";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export default function DynamicForm({ formFields = [], initialValues = {}, onSubmit, onFieldChange }) {
  const [formData, setFormData] = useState(() => {
    const normalized = {};
    for (const key in initialValues) {
      const val = initialValues[key];
      if (key === "customer_id" && val?._id) normalized[key] = val._id;
      else if (key === "supplier_id" && val?._id) normalized[key] = val._id;
      else if (key === "items" && Array.isArray(val))
        normalized[key] = val.map(p => ({
          product_id: p.product?._id || p.product_id,
          quantity: p.quantity,
          unit: p.unit || "",
          unit_price: p.unit_price || 0,
          discount: p.discount || 0,
          tax_rate: p.tax_rate || 0,
        }));
      else normalized[key] = val;
    }
    return normalized;
  });

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    onFieldChange?.(name, value);
  };

  const removeProductRow = (index) => {
    setFormData(prev => ({ ...prev, items: prev.items.filter((_, i) => i !== index) }));
  };

  const handleProductChange = (index, key, value) => {
    setFormData(prev => {
      const updated = [...(prev.items || [])];
      if (["quantity", "unit_price", "discount", "tax_rate"].includes(key)) {
        updated[index][key] = value === "" ? "" : Number(value);
      } else {
        updated[index][key] = value;
      }

      // Recalculate totals
      const qty = Number(updated[index].quantity) || 0;
      const price = Number(updated[index].unit_price) || 0;
      const discount = Number(updated[index].discount) || 0;
      const tax_rate = Number(updated[index].tax_rate) || 0;

      const line_subtotal = qty * price - discount;
      const tax_amount = +(line_subtotal * tax_rate / 100).toFixed(2);
      updated[index].tax_amount = tax_amount;
      updated[index].line_total = +(line_subtotal + tax_amount).toFixed(2);

      return { ...prev, items: updated };
    });
  };

  // totals
  const totals = useMemo(() => {
    let grand_total = 0;
    let subtotal = 0;
    let tax_total = 0;

    const itemsWithTotals = (formData.items || []).map(item => {
      const qty = Number(item.quantity) || 0;
      const price = Number(item.unit_price) || 0;
      const discount = Number(item.discount) || 0;
      const tax_rate = Number(item.tax_rate) || 0;

      const line_subtotal = qty * price - discount;
      const tax_amount = +(line_subtotal * tax_rate / 100).toFixed(2);
      const line_total = line_subtotal + tax_amount;

      subtotal += line_subtotal;
      tax_total += tax_amount;
      grand_total += line_total;

      return { ...item, line_total, tax_amount };
    });

    return { itemsWithTotals, grand_total, subtotal, tax_total };
  }, [formData.items]);

  const handleSubmit = (e) => {
    e.preventDefault();
    for (const field of formFields) {
      if (field.required && !formData[field.name]) {
        alert(`${field.label} is required`);
        return;
      }
    }
    onSubmit?.(formData);
  };

  // group fields by row
  const groupedFields = useMemo(() => {
    const rows = {};
    formFields.forEach(field => {
      const r = field.row || 1;
      if (!rows[r]) rows[r] = [];
      rows[r].push(field);
    });
    return rows;
  }, [formFields]);

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--card)] text-[var(--card-foreground)] p-6 rounded-xl shadow-md border border-[var(--card-border)] space-y-6"
    >
      {Object.entries(groupedFields).map(([rowIndex, fields]) => (
        <div key={rowIndex} className="grid grid-cols-3 gap-6">
          {fields.map((field) => {
            if (field.showIf && !field.showIf(formData)) return null;

            return (
              <div key={field.name} className={`col-span-${field.colSpan || 1} flex flex-col space-y-2`}>
                <Label htmlFor={field.name} className="text-sm font-medium text-[var(--muted-foreground)]">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </Label>

                {field.type === "multiProduct" ? (
                  <>
                    {/* Select product */}
                    <Select
                    
                      value=""
                      onValueChange={(val) => {
                        if (!formData.items?.some((i) => i.product_id === val)) {
                          setFormData(prev => ({
                            ...prev,
                            items: [...(prev.items || []), { product_id: val, quantity: "", unit: "", unit_price: "", discount: "", tax_rate: "" }]
                          }));
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Products" />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Product rows */}
                    <div className="flex flex-col gap-3 mt-3">
                      {totals.itemsWithTotals.map((item, i) => {
                        const product = field.options?.find(opt => opt.value === item.product_id);
                        return (
                          <div key={i} className="flex gap-3 items-center bg-[var(--input-bg)] p-3 rounded-lg shadow-sm border border-[var(--input-border)]">
                            <span className="flex-1">{product?.label || "Unknown"}</span>
                            <Input type="number" min={1} value={item.quantity} onChange={e => handleProductChange(i, "quantity", e.target.value)} placeholder="Qty" className="w-20" />
                            <Input type="number" min={0} value={item.unit_price} onChange={e => handleProductChange(i, "unit_price", e.target.value)} placeholder="Unit Price" className="w-24" />
                            <Input type="number" min={0} value={item.discount} onChange={e => handleProductChange(i, "discount", e.target.value)} placeholder="Discount" className="w-20" />
                            <Select value={item.unit || ""} onValueChange={val => handleProductChange(i, "unit", val)} className="w-20">
                              <SelectTrigger><SelectValue placeholder="Unit" /></SelectTrigger>
                              <SelectContent>
                                {["pcs", "kg", "litre", "meter", "box", "packet", "dozen"].map(u => (
                                  <SelectItem key={u} value={u}>{u}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Select value={item.tax_rate || 0} onValueChange={val => handleProductChange(i, "tax_rate", val)} className="w-20">
                              <SelectTrigger><SelectValue placeholder="Tax %" /></SelectTrigger>
                              <SelectContent>
                                {[0, 5, 12, 18, 28].map(rate => <SelectItem key={rate} value={rate}>{rate}%</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <span className="w-24">₹ {item.line_total.toFixed(2)}</span>
                            <Button type="button" size="icon" variant="destructive" onClick={() => removeProductRow(i)} className="rounded-full">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Totals */}
                    <div className="flex flex-col items-end gap-1 font-semibold text-lg mt-2">
                      <div>Subtotal: ₹ {totals.subtotal.toFixed(2)}</div>
                      <div>Tax: ₹ {totals.tax_total.toFixed(2)}</div>
                      <div>Grand Total: ₹ {totals.grand_total.toFixed(2)}</div>
                    </div>
                  </>
                ) : field.type === "select" ? (
                  <Select
                    value={formData[field.name] || ""}
                    onValueChange={(val) => handleChange(field.name, val)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={`Select ${field.label}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options?.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : field.type === "textarea" ? (
                  <Textarea
                    value={formData[field.name] || ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={`Enter ${field.label}`}
                    required={field.required}
                    className="rounded-lg bg-[var(--input-bg)] text-[var(--input-foreground)] border border-[var(--input-border)]"
                  />
                ) : (
                  <Input
                    id={field.name}
                    type={field.type}
                    value={formData[field.name] || ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={field.label}
                    required={field.required}
                    className="rounded-lg bg-[var(--input-bg)] text-[var(--input-foreground)] border border-[var(--input-border)]"
                  />
                )}
              </div>
            );
          })}
        </div>
      ))}

      <Button type="submit" className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 rounded-lg py-2 font-medium shadow-md">
        Submit
      </Button>
    </form>
  );
}
