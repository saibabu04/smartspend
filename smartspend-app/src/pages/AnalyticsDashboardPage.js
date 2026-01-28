import React, { useEffect } from "react";
import CategoryPieChart from "../components/charts/CategoryPieChart";
import MonthlyBarChart from "../components/charts/MonthlyBarChart";

const AnalyticsDashboardPage = () => {
  useEffect(() => {
    document.title = "SmartSpend – Analytics Dashboard";
  }, []);

  // Demo Data
  const categoryData = [
    { name: "Food", value: 3500 },
    { name: "Transport", value: 1200 },
    { name: "Shopping", value: 2200 },
    { name: "Bills", value: 2800 },
    { name: "Health", value: 950 },
    { name: "Entertainment", value: 850 },
  ];

  const monthlyData = [
    { month: "Jan", spent: 12500 },
    { month: "Feb", spent: 9800 },
    { month: "Mar", spent: 11200 },
    { month: "Apr", spent: 10100 },
  ];

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-green-700 mb-4 text-center">
        Analytics Dashboard
      </h1>

      <p className="text-gray-600 text-lg text-center mb-10 max-w-3xl mx-auto">
        Visualize spending trends, income breakdowns, and category-wise distribution.
      </p>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-5 bg-white rounded-xl shadow text-center">
          <h3 className="text-sm text-gray-500">Total Spent (This Month)</h3>
          <p className="text-2xl font-bold text-red-600">₹12,500</p>
        </div>
        <div className="p-5 bg-white rounded-xl shadow text-center">
          <h3 className="text-sm text-gray-500">Largest Category</h3>
          <p className="text-2xl font-bold text-green-600">Food</p>
        </div>
        <div className="p-5 bg-white rounded-xl shadow text-center">
          <h3 className="text-sm text-gray-500">Transactions</h3>
          <p className="text-2xl font-bold text-blue-600">48</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <CategoryPieChart data={categoryData} />
        <MonthlyBarChart data={monthlyData} />
      </div>
    </div>
  );
};

export default AnalyticsDashboardPage;
