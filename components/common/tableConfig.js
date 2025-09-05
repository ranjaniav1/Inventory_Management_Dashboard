// components/common/tableConfigs.js

export const tableConfigs = {
    products: {
        headings: ["Name", "SKU", "Purchase Price", , "Selling Price", "Quantity", "Reorder Level", "Supplier", "Category", "Created At", "Updated At", "Actions"],
    },
    customers: {
        headings: ["Name", "Phone", "Address", "Created At", "Updated At", "Actions"],
    },
    categories: {
        headings: ["Name", "Created At", "Updated At", "Actions"],
    },
    suppliers: {
        headings: ["Name",  "Email", "Phone", "Products", "Created At", "Updated At", "Actions"],
    },
    orders: {
        headings: ["Customer", "Product", "qty", "Price", "total Price", "Order Date", "Status", "Created At", "Updated At", "Actions"],
    },
    users: {
        headings: ["Name", "Business Name", "Role", "Email", "Status", "Created At", "Updated At", "Actions"],
    },
};
