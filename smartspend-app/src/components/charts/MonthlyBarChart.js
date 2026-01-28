import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MonthlyBarChart = ({ data = [] }) => {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div className="bg-white rounded-xl shadow p-6 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Monthly Spending Trend
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Track how your spending changes from month to month.
      </p>

      {hasData ? (
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value) => `₹${value.toLocaleString()}`}
                cursor={{ fill: "#f9fafb" }}
              />
              <Bar dataKey="spent" fill="#16a34a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
          No monthly history yet. Start tracking expenses to see this chart.
        </div>
      )}
    </div>
  );
};

export default MonthlyBarChart;

