// components/common/tableConfigs.js

export const tableConfigs = {
    products: {
        headings: ["Name", "SKU", "Purchase Price", "Selling Price", "Quantity", "Reorder Level", "Supplier", "Category", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Product Name", type: "text" },
            { name: "purchase_price", label: "Purchase Price", type: "number" },
            { name: "selling_price", label: "Selling Price", type: "number" },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "reorder_level", label: "Reorder Level", type: "number" },
            { name: "category", label: "Category", type: "select", options: [] },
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
        headings: ["Name", "Email", "Phone", "Company", "GSTIN", "Products", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Supplier Name", type: "text" },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "company_name", label: "Company Name", type: "text" },
            { name: "gstin", label: "GSTIN", type: "text" },
           
        ],
    },

    orders: {
        headings: ["Customer", "Product", "qty", "total Price", "Order Date", "Status", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "customer_id", label: "Customer", type: "select", options: [] },
            { name: "products", label: "products", type: "multiProduct", options: [] },
            {
                name: "status", label: "Status", type: "select", options: [
                    { value: "pending", label: "Pending" },
                    { value: "shipped", label: "Shipped" },
                    { value: "delivered", label: "Delivered" }
                ]
            },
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
