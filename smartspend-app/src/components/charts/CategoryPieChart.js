import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#16a34a", "#0ea5e9", "#f97316", "#e11d48", "#6366f1", "#22c55e"];

const CategoryPieChart = ({ data = [] }) => {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div className="bg-white rounded-xl shadow p-6 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Spending by Category
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        See which categories are taking most of your budget.
      </p>

      {hasData ? (
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                paddingAngle={3}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.name}-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => `₹${value.toLocaleString()}`}
                cursor={{ fill: "#f9fafb" }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
          No data available yet. Add some expenses to see insights.
        </div>
      )}
    </div>
  );
};

export default CategoryPieChart;

