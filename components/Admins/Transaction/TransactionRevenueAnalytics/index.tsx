import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const dailyRevenueData = [
  { date: "2025-04-01", revenue: 1200 },
  { date: "2025-04-02", revenue: 1500 },
  { date: "2025-04-03", revenue: 900 },
  { date: "2025-04-04", revenue: 1800 },
  { date: "2025-04-05", revenue: 2000 },
  { date: "2025-04-06", revenue: 1700 },
  { date: "2025-04-07", revenue: 1400 },
];

const monthlyRevenueData = [
  { month: "Jan", revenue: 15000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 12000 },
  { month: "Apr", revenue: 20000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 19000 },
];

const paymentStatusData = [
  { name: "Total Transaction", value: 500, color: "#eab308" },
  { name: "Success", value: 400, color: "#22c55e" },
  { name: "Expired", value: 100, color: "#ef4444" },
];

const TransactionRevenueAnalytics = () => {
  const [view, setView] = useState<"daily" | "monthly">("daily");

  return (
    <div className="w-full flex justify-between items-start flex-wrap gap-4 md:space-y-8 mt-4">
      {/* Line Chart Section */}
      <div className="bg-white dark:bg-n-8 flex-1 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex flex-col items-start">
          <h2 className="text-2xl md:text-xl font-bold text-gray-800 dark:text-n-2">
            Revenue Trends
          </h2>
          <div className="flex space-x-2 mt-4 sm:mt-2">
            <button
              onClick={() => setView("daily")}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                view === "daily"
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-white dark:bg-n-8 text-gray-600 dark:text-n-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-n-7"
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setView("monthly")}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                view === "monthly"
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-white dark:bg-n-8 text-gray-600 dark:text-n-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-n-7"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
        <div className="p-6">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart
              data={view === "daily" ? dailyRevenueData : monthlyRevenueData}
              margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
            >
              <XAxis
                dataKey={view === "daily" ? "date" : "month"}
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                axisLine={{ stroke: "#e5e7eb" }}
              />
              <YAxis
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                axisLine={{ stroke: "#e5e7eb" }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #4b5563",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                  color: "#fff",
                }}
                labelStyle={{ color: "#000000" }}
                formatter={(value: number) => [`$${value}`, "Revenue"]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ fill: "#6366f1", r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart Section */}
      <div className="bg-white dark:bg-n-8 md:w-full w-[45%] rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl xl:text-xl font-bold text-gray-800 dark:text-n-2">
            Monthly Payment Status
          </h2>
        </div>
        <div className="p-6">
          <ResponsiveContainer width="100%" height={405}>
            <PieChart>
              <Pie
                data={paymentStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} (${(percent * 100).toFixed(0)}%)`
                }
                labelLine={{ stroke: "#9ca3af" }}
              >
                {paymentStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #4b5563",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                  color: "#fff",
                }}
                labelStyle={{ color: "#f9fafb" }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                formatter={(value) => (
                  <span className="text-gray-700 dark:text-n-2 font-medium">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default TransactionRevenueAnalytics;
