import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const dailyVisitorsData = [
  { date: "2025-04-01", visitors: 300 },
  { date: "2025-04-02", visitors: 500 },
  { date: "2025-04-03", visitors: 250 },
  { date: "2025-04-04", visitors: 400 },
  { date: "2025-04-05", visitors: 600 },
  { date: "2025-04-06", visitors: 350 },
  { date: "2025-04-07", visitors: 450 },
];

const monthlyVisitorsData = [
  { month: "Jan", visitors: 8000 },
  { month: "Feb", visitors: 10500 },
  { month: "Mar", visitors: 9500 },
  { month: "Apr", visitors: 12000 },
  { month: "May", visitors: 14300 },
  { month: "Jun", visitors: 13100 },
];

const TrafficChart = () => {
  const [view, setView] = useState<"daily" | "monthly">("daily");

  return (
    <div className="bg-n-1 dark:bg-n-8 w-full rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex flex-col items-start">
        <h2 className="text-2xl md:text-xl font-bold text-gray-800 dark:text-n-2">
          Traffic Stats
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
            data={view === "daily" ? dailyVisitorsData : monthlyVisitorsData}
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
              tickFormatter={(value) => `${value}`}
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
              formatter={(value: number) => [`${value}`, "Visitors"]}
            />
            <Line
              type="monotone"
              dataKey="visitors"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: "#10b981", r: 5 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrafficChart;
