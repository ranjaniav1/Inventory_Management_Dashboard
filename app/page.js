"use client";

import { useEffect, useState } from "react";
import { getInventory } from "@/services/inventory";
import CustomStatCard from "@/components/common/CustomCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await getInventory();
      setData(res); // 👈 use .data from API response
    }
    fetchData();
  }, []);

  if (!data) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 space-y-10">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <CustomStatCard title="Total Products" count={data.totalProducts} />
        <CustomStatCard title="Current Stock Value" count={data.currentStockValue} />
        <CustomStatCard title="Total Sales Value" count={data.totalSalesValue} />
        <CustomStatCard title="Total Purchases Value" count={data.totalPurchasesValue} />
        <CustomStatCard title="Net Profit/Loss" count={data.netProfitLoss} />
        <CustomStatCard title="Active Customers" count={data.activeCustomers} />
        <CustomStatCard title="Active Suppliers" count={data.activeSuppliers} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sales vs Purchases vs Profit */}
        <div className="rounded-2xl shadow p-4 bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-4">Sales vs Purchases vs Profit</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.trendAgg}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#4CAF50" />
              <Line type="monotone" dataKey="purchases" stroke="#2196F3" />
              <Line type="monotone" dataKey="profit" stroke="#FF9800" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="rounded-2xl shadow p-4 bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-4">Top Products</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.topProducts}>
              <XAxis dataKey="productName" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalQuantity" fill="#4F46E5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Customers */}
        <div className=" rounded-2xl shadow p-4 bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-4">Top Customers</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.topCustomers}>
              <XAxis dataKey="customerName" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalSales" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payment Status */}
        <div className=" rounded-2xl shadow p-4 bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-4">Payment Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.paymentStatus}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {data.paymentStatus.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={["#34D399", "#FBBF24", "#EF4444"][index % 3]} // green, yellow, red
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stock Health (Horizontal Bar) */}
        <div className=" rounded-2xl shadow p-4 bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-4">Stock Health</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data.stockHealth}
              layout="vertical"
              margin={{ left: 40 }}
            >
              <XAxis type="number" dataKey="currentStock" />
              <YAxis type="category" dataKey="productName" />
              <Tooltip />
              <Bar dataKey="currentStock" fill="#F59E0B" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tax Summary (Bar) */}
        <div className=" rounded-2xl shadow p-4 bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-4">Tax Summary</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.taxSummary}>
              <XAxis dataKey="taxRate" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalTax" fill="#9333EA" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* High Profit Products */}
        <div className=" rounded-2xl shadow p-4 bg-[var(--card)]">
          <h2 className="text-lg font-semibold mb-4">High Profit Products</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.highProfitProducts}>
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalProfit" fill="#DC2626" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
