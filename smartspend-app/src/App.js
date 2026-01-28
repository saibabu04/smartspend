import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// ✅ MAIN PAGES
import HomePage from "./pages/HomePage";
import FeaturesPage from "./pages/FeaturesPage";
import PricingPage from "./pages/PricingPage";
import ContactPage from "./pages/ContactPage";

// ✅ REPORTS / BUDGETING OLD PAGES
import ReportsPage from "./pages/ReportsPage";
import BudgetingPage from "./pages/BudgetingPage";
import SetMonthlyGoalsPage from "./pages/SetMonthlyGoalsPage";
import TrackSavingsPage from "./pages/TrackSavingsPage";
import ExpenseAlertsPage from "./pages/ExpenseAlertsPage";
import VisualAnalyticsPage from "./pages/VisualAnalyticsPage";

// ✅ FEATURE DETAIL PAGES (correct ones)
import ExpenseTrackingPage from "./pages/ExpenseTrackingPage";
import AnalyticsDashboardPage from "./pages/AnalyticsDashboardPage";
import BudgetPlanningPage from "./pages/BudgetPlanningPage";
import SavingsGoalsPage from "./pages/SavingsGoalsPage";
import SecuritySyncPage from "./pages/SecuritySyncPage";
import CustomReportsPage from "./pages/CustomReportsPage";

// ✅ REMOVE IMPORTS THAT DO NOT EXIST
// ❌ ExpenseTrackingFeaturePage  (does not exist)
// ❌ CloudSyncPage (should be SecuritySyncPage)
// ❌ DetailedReportsPage (unused)
// ❌ SmartBudgetingPage  (unused)

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          {/* ✅ BASIC ROUTES */}
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* ✅ EXISTING REPORT & BUDGET ROUTES */}
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/budgeting" element={<BudgetingPage />} />
          <Route path="/budgeting/goals" element={<SetMonthlyGoalsPage />} />
          <Route path="/budgeting/savings" element={<TrackSavingsPage />} />
          <Route path="/budgeting/alerts" element={<ExpenseAlertsPage />} />
          <Route path="/budgeting/analytics" element={<VisualAnalyticsPage />} />

          {/* ✅ CLICKABLE FEATURE PAGE ROUTES */}
          <Route path="/expenses" element={<ExpenseTrackingPage />} />
          <Route path="/analytics-dashboard" element={<AnalyticsDashboardPage />} />
          <Route path="/budget-planning" element={<BudgetPlanningPage />} />
          <Route path="/goals" element={<SavingsGoalsPage />} />
          <Route path="/security" element={<SecuritySyncPage />} />
          <Route path="/custom-reports" element={<CustomReportsPage />} />

        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
