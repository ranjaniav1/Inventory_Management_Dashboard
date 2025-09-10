// components/common/tableConfigs.js

export const tableConfigs = {
    products: {
        headings: ["Name", "Category", "Supplier", "Opening Stock", "Current Stock", "Reorder Level", "Purchase Price", "Brand", "Description", "Created At", "Updated At", "Actions"],


        formFields: [
            { name: "name", label: "Product Name", type: "text", required: true },
            { name: "category", label: "Category", type: "select", options: [] },
            { name: "supplier", label: "Supplier", type: "select", options: [] },
            { name: "opening_stock", label: "Opening Stock", type: "number" },
            { name: "current_stock", label: "Current Stock", type: "number" },
            { name: "reorder_level", label: "Reorder Level", type: "number" },
            { name: "description", label: "Description", type: "textarea" },
            { name: "brand", label: "Brand", type: "text" },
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
        headings: ["Order No","Type","Customer / Supplier","Items","Subtotal","Discount","Tax","Grand Total","Payment Type", "Order Date", "Status", "Created At", "Updated At", "Actions"],
        formFields: [
            {
                name: "type",
                label: "Order Type",
                type: "select",
                options: [
                    { value: "sale", label: "Sale" },
                    { value: "purchase", label: "Purchase" },
                ],
            },
            {
                name: "customer_id",
                label: "Customer",
                type: "select",
                options: [], // fill dynamically from API
                showIf: (form) => form.type === "sale", // only show for sale
            },
            {
                name: "supplier_id",
                label: "Supplier",
                type: "select",
                options: [], // fill dynamically from API
                showIf: (form) => form.type === "purchase", // only show for purchase
            },
            {
                name: "state_of_supply",
                label: "State of Supply",
                type: "text",
            },
            {
                name: "items",
                label: "Products",
                type: "multiProduct", // custom component
                options: [], // will fetch products
            },
            {
                name: "payment_type",
                label: "Payment Type",
                type: "select",
                options: [
                    { value: "cash", label: "Cash" },
                    { value: "bank", label: "Bank Transfer" },
                    { value: "upi", label: "UPI" },
                    { value: "card", label: "Credit/Debit Card" },
                ],
            },
            {
                name: "status",
                label: "Status",
                type: "select",
                options: [
                    { value: "pending", label: "Pending" },
                    { value: "shipped", label: "Shipped" },
                    { value: "delivered", label: "Delivered" },
                ],
            },
            {
                name: "notes",
                label: "Notes",
                type: "textarea",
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
