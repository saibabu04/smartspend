import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const SavingsGoalsPage = () => {
  useEffect(() => {
    document.title = "SmartSpend – Savings Goals";
  }, []);

  const highlightCards = [
    {
      title: "Define clear goals",
      description:
        "Create focused savings targets for things like an emergency fund, vacation, or big purchases.",
    },
    {
      title: "Track progress visually",
      description:
        "Use progress bars and analytics to see how close you are to each goal at a glance.",
    },
    {
      title: "Stay motivated",
      description:
        "Celebrate each milestone and keep your saving habits consistent over time.",
    },
  ];

  return (
    <>
      <Header />
      <main className="content bg-gray-50 min-h-screen py-10 px-4">
        <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green-700 mb-3 text-center">
            Savings Goals
          </h1>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Turn your financial dreams into clear, trackable goals. SmartSpend
            helps you plan, monitor, and achieve what matters most.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {highlightCards.map((card) => (
              <div
                key={card.title}
                className="bg-green-50 border border-green-100 rounded-xl p-5 shadow-sm hover:shadow-md transition"
              >
                <h3 className="font-semibold text-green-800 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600">{card.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Start tracking your goals
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Use the dedicated savings tracker to add new goals, update how
              much you&apos;ve saved, and watch your progress grow over time.
            </p>
            <Link
              to="/budgeting/savings"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
            >
              Open Savings Tracker
            </Link>
          </div>

          <p className="text-xs text-gray-400 text-center">
            Tip: Combine savings goals with monthly budgeting and alerts to
            create a complete financial plan.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default SavingsGoalsPage;

