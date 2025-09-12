// components/common/tableConfigs.js

export const tableConfigs = {
    products: {
        headings: ["Name", "Category", "Supplier", "Opening Stock", "Current Stock", "Reorder Level", "Purchase Price", "Brand", "Description", "Created At", "Updated At", "Actions"],


        formFields: [
            { name: "name", label: "Product Name", type: "text", required: true, row: 1, colSpan: 1 },
            { name: "category", label: "Category", type: "select", options: [], required: true, row: 1, colSpan: 1 },
            { name: "supplier", label: "Supplier", type: "select", options: [], required: true, row: 1, colSpan: 1 },
            { name: "opening_stock", label: "Opening Stock", type: "number", row: 2, colSpan: 1 },
            { name: "current_stock", label: "Current Stock", type: "number", row: 2, colSpan: 1 },
            { name: "reorder_level", label: "Reorder Level", type: "number", row: 2, colSpan: 1 },
            { name: "purchase_price", label: "Purchase Price", type: "number", required: true, row: 3, colSpan: 1 },
            { name: "description", label: "Description", type: "textarea", row: 3, colSpan: 1 },
            { name: "brand", label: "Brand", type: "text", row: 3, colSpan: 1 },
        ],
    },
    customers: {
        headings: ["Name", "Phone", "Address", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Customer Name", type: "text", row: 1, colSpan: 1 },
            { name: "phone", label: "Phone", type: "tel", row: 1, colSpan: 1 },
            { name: "address", label: "Address", type: "textarea", row: 1, colSpan: 1 },

        ],
    },
    categories: {
        headings: ["Name", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Category Name", type: "text", required: true },
        ],
    },
    suppliers: {
        headings: ["Name", "Email", "Phone", "Company Name", "GSTIN", "Products Supplied", "Created At", "Updated At", "Actions"],
        formFields: [
            { name: "name", label: "Supplier Name", type: "text", row: 1, colSpan: 1 },
            { name: "email", label: "Email", type: "email", row: 1, colSpan: 1 },
            { name: "phone", label: "Phone", type: "tel", row: 1, colSpan: 1 },
            { name: "company_name", label: "Company Name", type: "text", row: 2, colSpan: 1 },
            { name: "gstin", label: "GSTIN", type: "text", row: 2, colSpan: 1 },


        ],
    },

    orders: {
        headings: ["Order number", "Type", "Customer", "Items", "Subtotal", "Discount total", "Tax total", "Grand Total", "Payment Type", "Invoice Date", "Payment Status", "Created At", "Updated At", "Actions"],
        formFields: [
            // {
            //     name: "type",
            //     label: "Order Type",
            //     type: "select",
            //     options: [
            //         { value: "sale", label: "Sale" },
            //         { value: "purchase", label: "Purchase" },
            //     ],
            //     required: true, row: 1, colSpan: 1
            // },
            {
                name: "customer_id",
                label: "Customer",
                type: "select",
                options: [], // fill dynamically from API
                required: true, row: 1, colSpan: 1
            },
            {
                name: "supplier_id",
                label: "Supplier",
                type: "select",
                options: [], // fill dynamically from API
                required: true, row: 1, colSpan: 1
            },
            {
                name: "state_of_supply",
                label: "State of Supply",
                type: "text", row: 1, colSpan: 1
            },
            {
                name: "payment_type",
                label: "Payment Type",
                type: "select",
                options: [{ value: "cash", label: "Cash" },
                { value: "check", label: "check" },
                { value: "credit", label: "credit" },], //will fetch 
                required: true, row: 2, colSpan: 1
            },
            {
                name: "payment_status",
                label: "Payment Status",
                type: "select",
                options: [
                    { value: "pending", label: "Pending" },
                    { value: "paid", label: "Paid" },
                    { value: "partial", label: "Partially Paid" },
                ],
                required: true, row: 2, colSpan: 1
            },
            {
                name: "items",
                label: "Products",
                type: "multiProduct", // custom component
                options: [], // will fetch products
                required: true, row: 3, colSpan: 3,
                fields: [
                    { name: "product_id", label: "Product", type: "select", options: [] },
                    { name: "qty", label: "Quantity", type: "number", required: true },
                    { name: "unit", label: "Unit", type: "select", options: ["pcs", "kg", "litre"], required: true }
                ]
            },

            {
                name: "notes",
                label: "Notes",
                type: "textarea", row: 2, colSpan: 1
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
