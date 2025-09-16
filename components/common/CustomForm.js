"use client";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";
import Select from "react-select";
import CustomButton from "./CustomButton";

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
    // ✅ Fix: Convert `product_id` → `product` for backend
    const finalData = {
      ...formData,
      items: (formData.items || []).map(item => ({
        product: item.product_id, // ✅ what backend expects
        quantity: item.quantity,
        unit: item.unit,
        unit_price: item.unit_price,
        discount: item.discount,
        tax_rate: item.tax_rate,
        description: item.description || "",
      })),
    };
    onSubmit?.(finalData);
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
  const selectCustomStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: 'var(--card)',
      color: 'var(--input-foreground)',
      borderColor: 'var(--card-border)',
      minHeight: '2.5rem',
      borderRadius: '0.5rem',
      padding: '0 0.25rem',
      boxShadow: 'none',
      width:"max-content"
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: 'var(--card)',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      zIndex: 9999,
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? 'var(--card-hover)' : 'var(--card)',
      // color: 'var(--card-foreground)',
      cursor: 'pointer',
    }),
    placeholder: (provided) => ({
      ...provided,
      color: 'var(--input-foreground)',
    }),
    singleValue: (provided) => ({
      ...provided,
      color: 'var(--input-foreground)',
    }),
  };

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
                      value={null} // default empty
                      styles={selectCustomStyles}
                      onChange={(selectedOption) => {
                        if (!selectedOption) return;

                        const val = selectedOption.value;
                        const selectedProduct = field.options?.find(opt => opt.value === val);

                        if (!selectedProduct) {
                          alert("Invalid product selected.");
                          return;
                        }

                        if (!formData.items?.some(i => i.product_id === val)) {
                          setFormData(prev => ({
                            ...prev,
                            items: [...(prev.items || []), {
                              product_id: val,
                              quantity: 1,
                              unit: "",
                              unit_price: selectedProduct.unit_price || 0,
                              discount: 0,
                              tax_rate: 0
                            }]
                          }));
                        }
                      }}
                      options={field.options?.map(opt => ({
                        value: opt.value,
                        label: opt.label
                      }))}
                      placeholder="Select Products"
                      isClearable
                      isSearchable

                    />

                    {/* Product rows table */}
                    {formData.items?.length > 0 && (
                      <div className="mt-4 ">
                        <table className="min-w-full text-sm text-left rounded-md overflow-hidden border border-[var(--input-border)]">
                          <thead className="bg-[var(--input-bg)] text-[var(--muted-foreground)]">
                            <tr>
                              <th className="px-4 py-2 font-semibold">Product</th>
                              <th className="px-4 py-2 font-semibold">Quantity</th>
                              <th className="px-4 py-2 font-semibold">Unit Price</th>
                              <th className="px-4 py-2 font-semibold">Discount</th>
                              <th className="px-4 py-2 font-semibold">Unit</th>
                              <th className="px-4 py-2 font-semibold">Tax Rate</th>
                              <th className="px-4 py-2 font-semibold text-center">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="bg-[var(--card)] text-[var(--foreground)]">
                            {totals.itemsWithTotals.map((item, i) => {
                              const product = field.options?.find(opt => opt.value === item.product_id);
                              return (
                                <tr key={i} className="border-t border-[var(--input-border)]">
                                  <td className="px-4 py-2 w-40">{product?.label || "Unknown"}</td>
                                  <td className="px-4 py-2 w-24">
                                    <Input
                                      type="number"
                                      min={1}
                                      value={item.quantity}
                                      onChange={e => handleProductChange(i, "quantity", e.target.value)}
                                      className="w-24"
                                    />
                                  </td>
                                  <td className="px-4 py-2 w-24">
                                    <Input type="number" min={0} value={item.unit_price} onChange={e => handleProductChange(i, "unit_price", e.target.value)} className="w-24" />
                                  </td>
                                  <td className="px-4 py-2 w-24">
                                    <Input
                                      type="number"
                                      min={0}
                                      value={item.discount}
                                      onChange={e => handleProductChange(i, "discount", e.target.value)}
                                      className="w-24"
                                    />
                                  </td>
                                  <td className="px-4 py-2 w-24">
                                    <Select
                                      value={item.unit ? { value: item.unit, label: item.unit } : null}
                                      onChange={(selectedOption) =>
                                        handleProductChange(i, "unit", selectedOption?.value || "")
                                      }
                                      options={[
                                        { value: "pcs", label: "pcs" },
                                        { value: "kg", label: "kg" },
                                        { value: "litre", label: "litre" },
                                        { value: "meter", label: "meter" },
                                        { value: "box", label: "box" },
                                        { value: "packet", label: "packet" },
                                        { value: "dozen", label: "dozen" },
                                      ]}
                                      placeholder="Unit"
                                      isClearable
                                      isSearchable
                                      styles={{
                                        ...selectCustomStyles,
                                        menuPortal: (base) => ({ ...base, zIndex: 9999 }), // 👈 fix dropdown visibility
                                      }}
                                      menuPortalTarget={document.body} // 👈 render outside table
                                    />
                                  </td>

                                  <td className="px-4 py-2 w-20">
                                    <Select
                                      value={
                                        item.tax_rate !== undefined && item.tax_rate !== null
                                          ? { value: item.tax_rate, label: `${item.tax_rate}%` }
                                          : null
                                      }
                                      onChange={(selectedOption) =>
                                        handleProductChange(i, "tax_rate", selectedOption?.value || 0)
                                      }
                                      options={[0, 5, 12, 18, 28].map((rate) => ({
                                        value: rate,
                                        label: `${rate}%`,
                                      }))}
                                      placeholder="Tax %"
                                      isClearable
                                      isSearchable
                                      styles={{
                                        ...selectCustomStyles,
                                        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                      }}
                                      menuPortalTarget={document.body}
                                    />
                                  </td>

                                  <td className="px-4 py-2 text-center w-16">
                                    <CustomButton
                                      type="button"
                                      size="icon"
                                      variant="destructive"
                                      icon={<Trash2 className="h-4 w-4" />}
                                      onClick={() => removeProductRow(i)}
                                      className="rounded-full"
                                    />

                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}


                    {/* Totals */}
                    <div className="flex flex-col items-end gap-1 font-semibold text-lg mt-2">
                      <div>Subtotal: ₹ {totals.subtotal.toFixed(2)}</div>
                      <div>Tax: ₹ {totals.tax_total.toFixed(2)}</div>
                      <div>Grand Total: ₹ {totals.grand_total.toFixed(2)}</div>
                    </div>
                  </>

                ) : field.type === "select" ? (
                  <Select
                    value={field.options?.find(opt => opt.value === formData[field.name]) || null}
                    onChange={(selectedOption) => handleChange(field.name, selectedOption?.value)}
                    options={field.options}
                    placeholder={`Select ${field.label}`}
                    isClearable
                    styles={selectCustomStyles}

                  />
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

      <CustomButton
        type="submit"
        label="Submit"
        className="w-full py-2 font-medium shadow-md hover:opacity-90 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)]"
      />

    </form>
  );
}
