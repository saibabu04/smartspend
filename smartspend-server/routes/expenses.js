const express = require("express");
const Expense = require("../models/Expense");

const router = express.Router();

// GET /api/expenses - list all expenses (optionally by user later)
router.get("/", async (req, res, next) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json({ data: expenses });
  } catch (err) {
    next(err);
  }
});

// POST /api/expenses - create a new expense
router.post("/", async (req, res, next) => {
  try {
    const { title, category, amount, date, notes } = req.body;

    if (!title || !category || amount == null) {
      return res.status(400).json({
        error: "title, category and amount are required",
      });
    }

    const expense = await Expense.create({
      title,
      category,
      amount,
      date: date || Date.now(),
      notes: notes || "",
    });

    res.status(201).json({ data: expense });
  } catch (err) {
    next(err);
  }
});

// PUT /api/expenses/:id - update an expense
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const expense = await Expense.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!expense) {
      return res.status(404).json({ error: "Expense not found" });
    }

    res.json({ data: expense });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/expenses/:id - delete an expense
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Expense.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Expense not found" });
    }

    res.json({ message: "Expense deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

