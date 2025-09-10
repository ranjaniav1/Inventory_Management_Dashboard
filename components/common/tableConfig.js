// components/common/tableConfigs.js

export const tableConfigs = {
    products: {
        headings: ["Name", "Category", "Supplier", "Opening Stock", "Current Stock", "Reorder Level", "Purchase Price", "Brand", "Description", "Created At", "Updated At", "Actions"],


        formFields: [
            { name: "name", label: "Product Name", type: "text", required: true },
            { name: "category", label: "Category", type: "select", options: [],required:true },
            { name: "supplier", label: "Supplier", type: "select", options: [],required:true },
            { name: "opening_stock", label: "Opening Stock", type: "number" },
            { name: "current_stock", label: "Current Stock", type: "number" },
            { name: "reorder_level", label: "Reorder Level", type: "number" },
            { name: "purchase_price", label: "Purchase Price", type: "number",required:true },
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
        headings: ["Name", "Email", "Phone", "Company Name", "GSTIN", "Products Supplied", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Supplier Name", type: "text" },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "company_name", label: "Company Name", type: "text" },
            { name: "gstin", label: "GSTIN", type: "text" },

        ],
    },

    orders: {
        headings: ["Order number", "Type", "Customer / Supplier", "Items", "Subtotal", "Discount total", "Tax total", "Grand Total", "Payment Type", "Invoice Date", "Payment Status", "Created At", "Updated At", "Actions"],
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
            },
            {
                name: "supplier_id",
                label: "Supplier",
                type: "select",
                options: [], // fill dynamically from API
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
                options: [], //will fetch 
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
        formFields: [
            { name: "name", label: "Full Name", type: "text" },
            { name: "businessName", label: "Business Name", type: "text" },
            { name: "role", label: "Role", type: "select", options: ["Admin", "Manager", "User"] },
            { name: "email", label: "Email", type: "email" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
        ]
    },

};
