import formatDate from "./FormateDate";
export const normalizeKey = (col) => {
  return (typeof col === "string"
    ? col.toLowerCase().replace(/[\s/]+/g, "_")   // Replace spaces and slashes with underscores
    : col.id
  );
};

export const getCellValue = (row, col, section) => {
  // Convert column heading to key
  const key = normalizeKey(col);
  // Debug log to inspect problematic fields
  if (section === "orders" && (key === "customer" || key === "items")) {
    console.log(`DEBUG getCellValue: key=${key}`, row[key]);
  }
  // ---------- ORDERS SECTION ----------
  if (section === "orders") {
    switch (key) {

      case "order_number":
        return row.order_number ?? "-";

      case "type":
        return row.type ?? "-";


      case "customer":
        return row.customer?.name ?? "-";


      case "items":
        if (!row.items?.length) return "-";
        return row.items
          .map(item => item.product?.name ?? "Unknown Product")
          .join(", ");


      case "subtotal":
        return row.subtotal ?? 0;

      case "discount_total":
        return row.discount_total ?? 0;

      case "tax_total":
        return row.tax_total ?? 0;

      case "grand_total":
        return row.grand_total ?? 0;

      case "payment_type":
        return row.payment_type ?? "-";

      case "payment_status":
        return row.payment_status ?? "-";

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


  // ---------- SUPPLIERS SECTION ----------
  if (section === "suppliers") {
    switch (key) {
      case "products_supplied":
        return row.name ?? "-"

      case "company":
      case "company_name":
        return row.company_name ?? "-";

      case "created_at":
        return formatDate(row.created_at);

      case "updated_at":
        return formatDate(row.updated_at);

      default:
        return row[key] ?? "-";
    }
  }

  // ---------- PRODUCTS SECTION ----------
  if (section === "products") {
    switch (key) {
      case "name":
        return row.name ?? "-";

      case "category":
        return row.category ?? "-";

      case "supplier":
        return row.supplier ?? "-";

      case "opening_stock":
        return row.opening_stock ?? 0;

      case "current_stock":
        return row.current_stock ?? 0;

      case "reorder_level":
        return row.reorder_level ?? 0;

      case "purchase_price":
        return row.purchase_price ?? 0;

      case "brand":
        return row.brand ?? "-";

      case "description":
        return row.description ?? "-";

      case "created_at":
        return formatDate(row.created_at);

      case "updated_at":
        return formatDate(row.updated_at);

      default:
        return row[key] ?? "-";
    }
  }

  // ---------- DEFAULT DATE HANDLING ----------
  if (key.includes("created") || key.includes("updated") || key.includes("date")) {
    return formatDate(row[key]);
  }

  // ---------- FALLBACK ----------
  return String(row[key] ?? "-");
};
