// services/index.js
import { createCustomer, deleteCustomer, getCustomers, updateCustomer } from "@/services/customers";
import { createCategory, deleteCategory, getCategories, updateCategory } from "@/services/category";
import { createSupplier, deleteSupplier, getSuppliers, updateSupplier } from "@/services/suppliers";
import { createProduct, deleteProduct, getProducts, updateProduct } from "@/services/product";
import { createOrder, deleteOrder, getOrders, updateOrderStatus } from "@/services/Order";
import { getAllUsers } from "./user";

export const createApis = {
    customers: createCustomer,
    categories: createCategory,
    suppliers: createSupplier,
    products: createProduct,
    orders: createOrder,
};
export const getApis = {
    customers: getCustomers,
    categories: getCategories,
    suppliers: getSuppliers,
    products: getProducts,
    orders: getOrders,
    users:getAllUsers
};
export const deleteApis = {
    customers: deleteCustomer,
    categories: deleteCategory,
    suppliers: deleteSupplier,
    products: deleteProduct,
    orders: deleteOrder,
};
export const updateApis = {
    customers: updateCustomer,
    categories: updateCategory,
    suppliers: updateSupplier,
    products: updateProduct,
    orders: updateOrderStatus,
};
