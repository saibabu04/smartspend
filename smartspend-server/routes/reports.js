const express = require("express");
const Expense = require("../models/Expense");
const Budget = require("../models/Budget");

const router = express.Router();

// GET /api/reports/summary
// High-level summary combining expenses and budgets
router.get("/summary", async (req, res, next) => {
  try {
    const [expenses, budgets] = await Promise.all([
      Expense.find(),
      Budget.find(),
    ]);

    const totalSpent = expenses.reduce(
      (sum, exp) => sum + (exp.amount || 0),
      0
    );
    const totalBudget = budgets.reduce(
      (sum, b) => sum + (b.limit || 0),
      0
    );

    const remaining = totalBudget - totalSpent;

    res.json({
      data: {
        totalSpent,
        totalBudget,
        remaining,
        expenseCount: expenses.length,
        budgetCount: budgets.length,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

