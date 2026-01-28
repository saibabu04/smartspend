import React, { useEffect, useState } from "react";

const ExpenseTrackingPage = () => {
  useEffect(() => {
    document.title = "SmartSpend – Expense Tracking";
  }, []);

const [expenses] = useState([]);


  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-green-700 mb-4 text-center">
        Expense Tracking
      </h1>
      <p className="text-gray-600 text-lg text-center mb-8 max-w-2xl mx-auto">
        Record and categorize your expenses easily. Understand where your money goes.
      </p>

      {/* Card */}
      <div className="bg-white p-6 shadow-md rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Your Expenses</h2>

        {expenses.length === 0 ? (
          <p className="text-gray-500">No expenses added yet.</p>
        ) : (
          <div className="space-y-3">
            {expenses.map((x) => (
              <div
                key={x.id}
                className="p-3 bg-gray-50 rounded-lg flex justify-between"
              >
                <div>
                  <p className="font-semibold">{x.title}</p>
                  <p className="text-sm text-gray-500">{x.category}</p>
                </div>
                <p className="font-semibold text-red-600">₹{x.amount}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseTrackingPage;
