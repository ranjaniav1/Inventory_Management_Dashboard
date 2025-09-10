import formatDate from "./FormateDate";

export const getCellValue = (row, col, section) => {
  // Convert column heading to key
  const key = typeof col === "string" ? col.toLowerCase().replace(/\s/g, "_") : col.id;

  if (section === "orders") {
    switch (key) {
      case "order_no":
      case "order_number":
        return row.order_number ?? "-";

      case "type":
        return row.type ?? "-";

      case "customer_supplier":
      case "customer_/_supplier": // fix for converted heading
        // show customer for sale, supplier for purchase
        if (row.type === "sale") return row.customer?.name ?? "-";
        if (row.type === "purchase") return row.supplier?.name ?? "-";
        return "-";

      case "items":
        if (!row.items?.length) return "-";

        return (
          <div className="grid grid-cols-3 gap-2">
            {row.items.map((item, idx) => (
              <div
                key={idx}
                className=" rounded-md  text-[var(--card-foreground)]"
              >
                <strong className="block">{item.product?.name || "-"}</strong>
               
              </div>
            ))}
          </div>
        );

      case "subtotal":
        return row.subtotal ?? 0;

      case "discount":
      case "discount_total":
        return row.discount_total ?? 0;

      case "tax":
      case "tax_total":
        return row.tax_total ?? 0;

      case "grand_total":
        return row.grand_total ?? 0;

      case "payment_type":
        return row.payment_type ?? "-";

      case "status":
      case "payment_status":
        return row.payment_status ?? "-";

      case "order_date":
      case "invoice_date":
        return formatDate(row.invoice_date);

      case "created_at":
        return formatDate(row.created_at);

      case "updated_at":
        return formatDate(row.updated_at);

      case "notes":
        return row.notes ?? "-";

      default:
        return row[key] ?? "-";
    }
  }

  // Suppliers section
  if (section === "suppliers") {
    switch (key) {
      case "products_supplied":
        return row.products_supplied?.length
          ? row.products_supplied.map((p, i) => <span key={i}>{p.name}</span>)
          : "-";
      case "company":
        return row.company_name ?? "-";
      case "created_at":
        return formatDate(row.created_at);
      case "updated_at":
        return formatDate(row.updated_at);
      default:
        return row[key] ?? "-";
    }
  }

  // Products section
  if (section === "products") {
    switch (key) {
      case "name":
        return row.name ?? "";
      case "category":
        return row.category?.name ?? "-"; // nested object
      case "supplier":
        return row.supplier?.name ?? "-"; // nested object
      case "unit":
        return row.unit ?? "-";
      case "current_stock":
        return row.current_stock ?? 0;
      case "purchase_price":
        return row.purchase_price ?? 0;
      case "brand":
        return row.brand ?? "-";
      case "created_at":
        return formatDate(row.created_at);
      case "updated_at":
        return formatDate(row.updated_at);
      default:
        return row[key] ?? "-";
    }
  }

  // Default date formatting
  if (key.includes("created") || key.includes("updated") || key.includes("date")) {
    return formatDate(row[key]);
  }

  return String(row[key] ?? "");
};
