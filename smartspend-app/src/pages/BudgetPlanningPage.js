import React, { useEffect, useState } from "react";
import SetBudgetModal from "../components/modals/SetBudgetModal";

const BudgetPlanningPage = () => {
  useEffect(() => {
    document.title = "SmartSpend – Budget Planning";
  }, []);

  const [open, setOpen] = useState(false);
  const [budgets, setBudgets] = useState([]);
  const [editBudget, setEditBudget] = useState(null);

  // Save or Update Budget
  const saveBudget = (payload) => {
    if (editBudget) {
      // Edit mode
      setBudgets((prev) =>
        prev.map((b) => (b.id === editBudget.id ? { ...b, ...payload } : b))
      );
      setEditBudget(null);
    } else {
      // Add mode
      setBudgets((prev) => [{ id: Date.now(), ...payload }, ...prev]);
    }

    setOpen(false);
  };

  // Delete Budget
  const deleteBudget = (id) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));
  };

  // Edit Budget Button Click
  const editBudgetHandler = (budgetObj) => {
    setEditBudget(budgetObj);
    setOpen(true);
  };

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-green-700 mb-4 text-center">
        Budget Planning
      </h1>

      <p className="text-gray-600 text-lg text-center mb-6">
        Set spending limits and keep your finances under control.
      </p>

      {/* Add Budget Button */}
      <div className="text-center mb-6">
        <button
          className="bg-green-600 text-white px-6 py-3 rounded-xl shadow hover:bg-green-700"
          onClick={() => {
            setEditBudget(null); // new mode
            setOpen(true);
          }}
        >
          + Set Budget
        </button>
      </div>

      {/* Budgets List */}
      <div className="bg-white shadow rounded-xl p-5">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Your Budgets
        </h3>

        {budgets.length === 0 ? (
          <p className="text-gray-500 text-center">No budgets added yet.</p>
        ) : (
          <div className="space-y-4">
            {budgets.map((b) => (
              <div
                key={b.id}
                className="p-4 bg-gray-50 rounded-xl flex justify-between items-center shadow-sm"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {b.category} — {b.month} {b.year}
                  </p>
                  <p className="text-sm text-gray-600">
                    Limit:{" "}
                    <span className="font-semibold text-green-700">
                      ₹{b.limit}
                    </span>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {/* Edit */}
                  <button
                    className="px-3 py-1 border rounded hover:bg-blue-100"
                    onClick={() =>
                      editBudgetHandler({
                        id: b.id,
                        category: b.category,
                        limit: b.limit,
                        month: b.month,
                        year: b.year,
                      })
                    }
                  >
                    Edit
                  </button>

                  {/* Delete */}
                  <button
                    className="px-3 py-1 border rounded hover:bg-red-100 text-red-600"
                    onClick={() => deleteBudget(b.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <SetBudgetModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setEditBudget(null);
        }}
        onSave={saveBudget}
        initialData={editBudget}
      />
    </div>
  );
};

export default BudgetPlanningPage;
