import React, { useState, useEffect } from "react";

const SetBudgetModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [form, setForm] = useState({
    category: "Food",
    limit: "",
    month: "January",
    year: new Date().getFullYear(),
  });

  const [error, setError] = useState("");

  // Load existing values when editing
  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (!form.limit) return setError("Please enter a budget limit.");
    setError("");
    onSave({ ...form, limit: Number(form.limit) });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center backdrop-blur-sm z-50">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md animate-fadeIn">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          {initialData ? "Edit Budget" : "Set Budget"}
        </h2>

        {/* Validation Error */}
        {error && (
          <p className="text-red-600 text-sm mb-2 font-medium">{error}</p>
        )}

        {/* Form Fields */}
        <div className="space-y-3">
          {/* Category */}
          <select
            name="category"
            className="w-full p-3 border rounded-lg"
            value={form.category}
            onChange={handleChange}
          >
            {[
              "Food",
              "Transport",
              "Shopping",
              "Bills",
              "Health",
              "Entertainment",
              "Others",
            ].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Limit */}
          <input
            type="number"
            name="limit"
            value={form.limit}
            onChange={handleChange}
            placeholder="Limit (₹)"
            className="w-full p-3 border rounded-lg"
          />

          {/* Month + Year */}
          <div className="grid grid-cols-2 gap-3">
            <select
              name="month"
              value={form.month}
              onChange={handleChange}
              className="p-3 border rounded-lg"
            >
              {[
                "January",
                "February",
                "March",
                "April",
                "May",
                "June",
                "July",
                "August",
                "September",
                "October",
                "November",
                "December",
              ].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <input
              type="number"
              name="year"
              value={form.year}
              onChange={handleChange}
              className="p-3 border rounded-lg"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            onClick={submit}
          >
            {initialData ? "Update Budget" : "Save Budget"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetBudgetModal;
