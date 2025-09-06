import formatDate from "./FormateDate";

export const getCellValue = (row, col, section) => {
  const key = col.toLowerCase().replace(/\s/g, "_");

  if (section === "orders") {
    switch (key) {
      case "customer":
        return row.customer_id?.name || "";

      case "product":
        if (!row.products?.length) return "-";

        return (
          <div className="flex flex-col gap-2">
            {row.products.map((p, idx) => (
              <div
                key={idx}
                className="p-2 border border-gray-200 rounded-md bg-[var(--card)] text-[var(--card-foreground)]"
              >
                <strong className="block">{p.product_id?.name || "-"}</strong>
                <div className="text-sm text-gray-600 flex flex-wrap gap-4 mt-1">
                  <span>Qty: {p.quantity ?? 0}</span>
                  <span>Price: ₹{p.price ?? 0}</span>
                  <span>Total: ₹{p.total_price ?? 0}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case "qty":
        // Sum of all product quantities
        return row.products?.length
          ? row.products.reduce((sum, p) => sum + (p.quantity || 0), 0)
          : 0;

     
      case "total_price":
        return row.total_price ?? 0;

      case "order_date":
        return formatDate(row.order_date);

      case "status":
        return row.status ?? "";

      case "created_at":
        return formatDate(row.created_at);

      case "updated_at":
        return formatDate(row.updated_at);

      default:
        return "";
    }
  }

  if (section === "suppliers") {
    switch (key) {
      case "products":
        return row.products_name?.length
          ? row.products_name.map((p, i) => <div key={i}>{p}</div>)
          : "-";

      case "products_supplied":
        return row.products_supplied?.length
          ? row.products_supplied.map((p, i) =>
            <span key={i}>{p.name}</span>
          )
          : "-";

      case "created_at":
        return formatDate(row.created_at);

      case "updated_at":
        return formatDate(row.updated_at);

      default:
        return row[key] ?? "";
    }
  }

  if (section === "products") {
    switch (key) {
      case "name":
        return row.name ?? "";
      case "quantity":
        return row.quantity ?? "";
      case "purchase_price":
        return row.purchase_price ?? "";
      case "selling_price":
        return row.selling_price ?? "";
      case "reorder_level":
        return row.reorder_level ?? "";
      case "sku":
        return row.sku ?? "";

      case "category":
        // Show category name
        return row.category?.name ?? "-";

      case "supplier":
        // Show supplier name or products supplied as badges
        return row.supplier?.name ?? "-";

      case "created_at":
        return formatDate(row.created_at);
      case "updated_at":
        return formatDate(row.updated_at);

      default:
        return row[key] ?? "";
    }
  }


  // For other sections, default mapping
  if (key.includes("created") || key.includes("updated") || key.includes("date")) {
    return formatDate(row[key]);
  }

  return String(row[key] ?? "");
};
