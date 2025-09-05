// components/common/tableConfigs.js

export const tableConfigs = {
    products: {
        headings: ["Name", "SKU", "Purchase Price", , "Selling Price", "Quantity", "Reorder Level", "Supplier", "Category", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Product Name", type: "text" },
            { name: "purchasePrice", label: "Purchase Price", type: "number" },
            { name: "sellingPrice", label: "Selling Price", type: "number" },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "reorderLevel", label: "Reorder Level", type: "number" },
            { name: "supplier", label: "Supplier", type: "select" }, // dropdown
            { name: "category", label: "Category", type: "select" },
        ],
    },
    customers: {
        headings: ["Name", "Phone", "Address", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Customer Name", type: "text" },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "address", label: "Address", type: "textarea" },
        ],
    },
    categories: {
        headings: ["Name", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Category Name", type: "text" },
        ],
    },
    suppliers: {
        headings: ["Name", "Email", "Phone", "Products", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Supplier Name", type: "text" },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "products", label: "Products", type: "multiselect" },
        ],
    },
    orders: {
        headings: ["Customer", "Product", "qty", "Price", "total Price", "Order Date", "Status", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "customer", label: "Customer", type: "select" },
            { name: "product", label: "Product", type: "select" },
            { name: "qty", label: "Quantity", type: "number" },
            { name: "price", label: "Price", type: "number" },
            { name: "status", label: "Status", type: "select", options: ["Pending", "Shipped", "Delivered"] },
        ],
    },
    users: {
        headings: ["Name", "Business Name", "Role", "Email", "Status", "Created At", "Updated At", "Actions"],
    },
    formFields: [
        { name: "name", label: "Full Name", type: "text" },
        { name: "businessName", label: "Business Name", type: "text" },
        { name: "role", label: "Role", type: "select", options: ["Admin", "Manager", "User"] },
        { name: "email", label: "Email", type: "email" },
        { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
    ]
};
