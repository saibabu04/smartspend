import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CustomReportsPage = () => {
  useEffect(() => {
    document.title = "SmartSpend – Custom Reports";
  }, []);

  return (
    <>
      <Header />
      <main className="p-10 text-center min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="max-w-3xl bg-white shadow-md rounded-2xl p-10 border border-gray-100">
          <h1 className="text-4xl font-bold text-green-700 mb-4">
            Custom Financial Reports 📊
          </h1>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            With SmartSpend’s <strong>Custom Reports</strong>, you can generate
            personalized insights tailored to your specific goals. Filter by
            categories, time periods, or projects to understand where your money
            goes and make smarter financial decisions.
          </p>

          <ul className="text-left list-disc list-inside text-gray-700 text-md mb-8">
            <li>Download category-wise spending summaries</li>
            <li>Compare monthly or yearly performance</li>
            <li>Visualize income vs expense trends</li>
            <li>Export reports to PDF or Excel</li>
          </ul>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
            <Link
              to="/reports"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              View Reports Dashboard →
            </Link>

            <Link
              to="/pricing"
              className="bg-white border border-green-600 text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Upgrade to Pro
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CustomReportsPage;
