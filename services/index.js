// services/index.js
import { createCustomer, deleteCustomer, getCustomers } from "@/services/customers";
import { createCategory, deleteCategory, getCategories } from "@/services/category";
import { createSupplier, deleteSupplier, getSuppliers } from "@/services/suppliers";
import { createProduct, deleteProduct, getProducts } from "@/services/product";
import { createOrder, deleteOrder, getOrders } from "@/services/Order";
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
