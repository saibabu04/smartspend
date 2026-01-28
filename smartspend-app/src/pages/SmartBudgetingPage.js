import React, { useEffect } from "react";
import "./SmartBudgetingPage.css";

const SmartBudgetingPage = () => {
  useEffect(() => {
    document.title = "SmartSpend – Smart Budgeting";
  }, []);

  return (
    <div className="p-10 max-w-5xl mx-auto budgeting-page">
      {/* Page Heading */}
      <h1 className="text-4xl font-bold mb-4 text-green-700 text-center">
        Smart Budgeting
      </h1>
      <p className="text-gray-600 text-lg text-center mb-10">
        Set personalized budgets and receive alerts to stay financially healthy.
      </p>

      {/* Budget Summary */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-10 budget-card">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Monthly Budget Overview – January 2025
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-green-100 text-center budget-card">
            <h3 className="text-xl font-bold text-green-700">₹15,000</h3>
            <p>Planned Budget</p>
          </div>

          <div className="p-5 rounded-xl bg-yellow-100 text-center budget-card">
            <h3 className="text-xl font-bold text-yellow-700">₹9,400</h3>
            <p>Total Spent</p>
          </div>

          <div className="p-5 rounded-xl bg-blue-100 text-center budget-card">
            <h3 className="text-xl font-bold text-blue-700">₹5,600</h3>
            <p>Remaining</p>
          </div>
        </div>
      </div>

      {/* Set Budget Button */}
      <div className="text-center mb-10">
        <button className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-700 transition set-budget-btn">
          + Set New Budget
        </button>
      </div>

      {/* Category-wise Budget List */}
      <div className="bg-white p-6 shadow-md rounded-xl budget-card">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Category-wise Budget
        </h2>

        <div className="space-y-6">
          {[
            { category: "Food", used: 3500, limit: 5000, color: "bg-red-500" },
            { category: "Transport", used: 1200, limit: 2000, color: "bg-blue-500" },
            { category: "Shopping", used: 2200, limit: 3000, color: "bg-green-600" },
            { category: "Bills", used: 2800, limit: 4000, color: "bg-purple-600" },
            { category: "Entertainment", used: 850, limit: 2000, color: "bg-pink-500" },
          ].map((item, index) => {
            const percentage = (item.used / item.limit) * 100;

            return (
              <div
                key={index}
                className="p-4 bg-gray-50 rounded-xl shadow-sm budget-card"
              >
                <div className="flex justify-between mb-1">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.category}
                  </h3>
                  <p className="font-medium text-gray-600">
                    ₹{item.used} / ₹{item.limit}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                  <div
                    className={`${item.color} h-3`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                {/* Status */}
                <p
                  className={`mt-2 text-sm font-medium ${
                    percentage >= 90 ? "text-red-600" : "text-gray-600"
                  }`}
                >
                  {percentage >= 90
                    ? "⚠️ You are close to exceeding this budget"
                    : "Within budget"}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SmartBudgetingPage;
