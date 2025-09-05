import formatDate from "./FormateDate";

export const getCellValue = (row, col, section) => {
  const key = col.toLowerCase().replace(/\s/g, "_");

  if (section === "orders") {
    switch (key) {
      case "customer":
        return row.customer_id?.name || "";
      case "product":
        return row.product_id?.name || "";
      case "qty":
        return row.quantity ?? "";
      case "price":
        return row.price ?? "";
      case "total_price":
        return row.total_price ?? "";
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

  // For other sections, default mapping
  if (key.includes("created") || key.includes("updated") || key.includes("date")) {
    return formatDate(row[key]);
  }

  return String(row[key] ?? "");
};
