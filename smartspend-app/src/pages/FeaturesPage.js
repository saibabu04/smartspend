import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FeatureCard from '../components/FeatureCard';
import { useNavigate } from 'react-router-dom';

const featureData = [
  {
    img: "https://cdn-icons-png.flaticon.com/512/1170/1170678.png",
    alt: "Expense Tracker",
    title: "Expense Tracking",
    description: "Record and categorize your expenses easily. Understand where your money goes.",
    route: "/expenses"
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/3208/3208768.png",
    alt: "Analytics Dashboard",
    title: "Analytics Dashboard",
    description: "Visualize spending trends, income breakdowns and distribution.",
    route: "/analytics-dashboard"
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
    alt: "Budget Planning",
    title: "Budget Planning",
    description: "Create budgets and get real-time alerts for overspending.",
    route: "/budgeting"
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/4727/4727247.png",
    alt: "Savings Goals",
    title: "Savings Goals",
    description: "Set and track savings targets efficiently.",
    route: "/goals"
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/3081/3081957.png",
    alt: "Sync & Security",
    title: "Cloud Sync & Security",
    description: "256-bit encrypted cloud sync for total safety.",
    route: "/security"
  },
  {
    img: "https://cdn-icons-png.flaticon.com/512/2920/2920244.png",
    alt: "Custom Reports",
    title: "Custom Reports",
    description: "Generate deep insights with custom report filters.",
    route: "/custom-reports"
  }
];

const FeaturesPage = () => {
  useEffect(() => {
    document.title = 'SmartSpend – Features';
  }, []);

  const navigate = useNavigate();

  return (
    <>
      <Header />

      <main className="content px-6 py-10 max-w-7xl mx-auto">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center text-green-700 mb-4">
          SmartSpend Features 🚀
        </h1>
        <p className="text-gray-600 text-center text-lg max-w-2xl mx-auto mb-10">
          Discover all the powerful tools SmartSpend offers for financial control.
        </p>

        {/* Feature Cards Grid */}
        <div className="feature-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureData.map((feature, index) => (
            <FeatureCard
              key={index}
              imageSrc={feature.img}
              altText={feature.alt}
              title={feature.title}
              description={feature.description}
              onClick={() => navigate(feature.route)}
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default FeaturesPage;
