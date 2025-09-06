"use client";

import { useEffect, useState } from "react";
import { getInventory } from "@/services/inventory";
import CustomStatCard from "@/components/common/CustomCard";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";



export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await getInventory();
      setData(res);
    }
    fetchData();
  }, []);

  if (!data) return <p className="text-center mt-10">Loading...</p>;

  // Format monthlyData for chart
  const monthlyChart = data.monthlyData.map((m) => ({
    name: `${m._id.month}/${m._id.year}`,
    Revenue: m.monthlyRevenue,
    Expenses: m.monthlyExpenses,
  }));

  return (
    <div className="p-6 space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <CustomStatCard title="Total Customers" count={data.totalCustomers} iconPosition="left" />
        <CustomStatCard title="Total Suppliers" count={data.totalSuppliers} iconPosition="left" />
        <CustomStatCard title="Total Products" count={data.totalProducts} iconPosition="left" />
        <CustomStatCard title="Stock Products" count={data.totalProfit} iconPosition="left" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profit & Loss Chart */}
        <Card className="md:col-span-2">
          <CardContent className="p-4">
            <h2 className="font-semibold mb-4">Profit & Loss</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Revenue" fill="#3b82f6" />
                <Bar dataKey="Expenses" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          {/* Low Stock Products */}
          <Card className="flex-1">
            <CardContent className="p-4">
              <h2 className="font-semibold mb-4">Low Stock Products</h2>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b">
                    <th className="p-2">Product</th>
                    <th className="p-2">SKU</th>
                    <th className="p-2">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {data.lowStockProducts.map((p) => (
                    <tr key={p.sku} className="border-b">
                      <td className="p-2">{p.name}</td>
                      <td className="p-2">{p.sku}</td>
                      <td className="p-2">{p.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
          {/* Top Selling */}
          <Card className="flex-1">
            <CardContent className="p-4">
              <h2 className="font-semibold mb-4">Top-Selling Products</h2>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  layout="vertical"
                  data={data.topSellingProducts}
                  margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip />
                  <Bar dataKey="totalSold" fill="#3b82f6" barSize={20} radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Revenue / Expenses Summary */}
        <Card>
          <CardContent >
            <h2 className="font-bold text-2xl">Revenue</h2>
            <p className="text-2xl font-bold text-green-600">₹{data.totalRevenue}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent >
            <h2 className="font-bold text-2xl">Expenses</h2>
            <p className="text-2xl font-bold text-red-500">₹{data.totalExpenses}</p>
          </CardContent>
        </Card>
      </div>


    </div>
  );
}
