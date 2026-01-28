const express = require("express");
const Budget = require("../models/Budget");

const router = express.Router();

// GET /api/budgets
router.get("/", async (req, res, next) => {
  try {
    const budgets = await Budget.find().sort({ year: -1, month: 1 });
    res.json({ data: budgets });
  } catch (err) {
    next(err);
  }
});

// POST /api/budgets
router.post("/", async (req, res, next) => {
  try {
    const { category, limit, month, year } = req.body;

    if (!category || limit == null || !month || !year) {
      return res.status(400).json({
        error: "category, limit, month and year are required",
      });
    }

    const budget = await Budget.create({
      category,
      limit,
      month,
      year,
    });

    res.status(201).json({ data: budget });
  } catch (err) {
    next(err);
  }
});

// PUT /api/budgets/:id
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const budget = await Budget.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!budget) {
      return res.status(404).json({ error: "Budget not found" });
    }

    res.json({ data: budget });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/budgets/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Budget.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Budget not found" });
    }

    res.json({ message: "Budget deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

