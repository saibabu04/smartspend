import React, { useEffect } from "react";
import "./DetailedReportsPage.css";

const DetailedReportsPage = () => {
  useEffect(() => {
    document.title = "SmartSpend – Detailed Reports";
  }, []);

  return (
    <div className="p-10 max-w-6xl mx-auto reports-page">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4 text-green-700 text-center">
        Detailed Reports
      </h1>
      <p className="text-gray-600 text-lg text-center mb-10">
        View comprehensive analytics and charts of your spending habits.
      </p>

      {/* Filter */}
      <div className="flex justify-center mb-10">
        <select className="border border-gray-300 p-3 rounded-lg shadow-sm hover:border-green-500 transition cursor-pointer">
          <option>2025</option>
          <option>2024</option>
          <option>2023</option>
        </select>
      </div>

      {/* Monthly Overview */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-10 reports-card">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Monthly Overview – January 2025
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-blue-100 text-center reports-card">
            <h3 className="text-xl font-bold text-blue-700">₹12,500</h3>
            <p>Total Spent</p>
          </div>

          <div className="p-5 rounded-xl bg-green-100 text-center reports-card">
            <h3 className="text-xl font-bold text-green-700">₹4,200</h3>
            <p>Highest Category</p>
          </div>

          <div className="p-5 rounded-xl bg-purple-100 text-center reports-card">
            <h3 className="text-xl font-bold text-purple-700">₹1,500</h3>
            <p>Lowest Category</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
        {/* Pie Chart Placeholder */}
        <div className="bg-white p-6 shadow-md rounded-xl text-center reports-card h-80 flex flex-col justify-center">
          <h2 className="text-xl font-semibold mb-3 text-gray-800">
            Expense Distribution (Pie Chart)
          </h2>
          <div className="h-full flex items-center justify-center text-gray-400">
            Pie Chart Placeholder
          </div>
        </div>

        {/* Bar Chart Placeholder */}
        <div className="bg-white p-6 shadow-md rounded-xl text-center reports-card h-80 flex flex-col justify-center">
          <h2 className="text-xl font-semibold mb-3 text-gray-800">
            Monthly Spending (Bar Chart)
          </h2>
          <div className="h-full flex items-center justify-center text-gray-400">
            Bar Chart Placeholder
          </div>
        </div>
      </div>

      {/* Category-wise Report */}
      <div className="bg-white p-6 shadow-md rounded-xl reports-card">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Category-wise Report
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Food", amount: 3500, color: "text-red-500" },
            { name: "Transport", amount: 1200, color: "text-blue-500" },
            { name: "Shopping", amount: 2200, color: "text-green-600" },
            { name: "Bills", amount: 2800, color: "text-purple-600" },
            { name: "Health", amount: 950, color: "text-yellow-600" },
            { name: "Entertainment", amount: 850, color: "text-pink-500" },
          ].map((cat, index) => (
            <div
              key={index}
              className="p-5 bg-gray-50 rounded-xl shadow-sm hover:shadow-lg reports-card transition cursor-pointer"
            >
              <h3 className={`text-xl font-bold mb-1 ${cat.color}`}>
                {cat.name}
              </h3>
              <p className="text-gray-600">Spent: ₹{cat.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailedReportsPage;
