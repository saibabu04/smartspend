const express = require("express");
const Expense = require("../models/Expense");

const router = express.Router();

// GET /api/analytics/summary
// Returns category-wise totals and monthly totals suitable for the charts
router.get("/summary", async (req, res, next) => {
  try {
    const expenses = await Expense.find();

    // Category-wise totals
    const categoryMap = {};
    // Monthly totals (by short month name)
    const monthlyMap = {};

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    expenses.forEach((exp) => {
      const amount = exp.amount || 0;

      // Category aggregation
      if (!categoryMap[exp.category]) {
        categoryMap[exp.category] = 0;
      }
      categoryMap[exp.category] += amount;

      // Month aggregation
      const d = exp.date ? new Date(exp.date) : new Date();
      const monthLabel = monthNames[d.getMonth()];
      if (!monthlyMap[monthLabel]) {
        monthlyMap[monthLabel] = 0;
      }
      monthlyMap[monthLabel] += amount;
    });

    const categoryData = Object.entries(categoryMap).map(([name, value]) => ({
      name,
      value,
    }));

    const monthlyData = Object.entries(monthlyMap).map(([month, spent]) => ({
      month,
      spent,
    }));

    const totalSpent = expenses.reduce(
      (sum, exp) => sum + (exp.amount || 0),
      0
    );

    res.json({
      data: {
        categoryData,
        monthlyData,
        totalSpent,
        transactionCount: expenses.length,
        largestCategory:
          categoryData.sort((a, b) => b.value - a.value)[0]?.name || null,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

