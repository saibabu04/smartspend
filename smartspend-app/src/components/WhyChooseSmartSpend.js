// WhyChooseSmartSpend.js
import React from "react";
import { useNavigate } from "react-router-dom";

const WhyChooseSmartSpend = () => {
  const navigate = useNavigate();
  const handleNavigate = (path) => navigate(path);

  const features = [
    {
      title: "Expense Tracking",
      description:
        "Log your expenses in seconds and categorize them automatically.",
      icon: "🛒",
      path: "/expense-tracking",
    },
    {
      title: "Detailed Reports",
      description:
        "Visualize your spending trends through charts and analytics.",
      icon: "📋",
      path: "/detailed-reports",
    },
    {
      title: "Smart Budgeting",
      description:
        "Set monthly budgets and get real-time alerts to stay on track.",
      icon: "✅",
      path: "/smart-budgeting",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Why Choose <span className="text-green-600">SmartSpend?</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature) => (
          <div
            key={feature.title}
            onClick={() => handleNavigate(feature.path)}
            className="bg-white shadow-md rounded-2xl p-8 text-center hover:shadow-lg transition-transform transform hover:-translate-y-1 cursor-pointer border border-gray-100"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseSmartSpend;
