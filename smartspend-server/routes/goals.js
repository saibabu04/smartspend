const express = require("express");
const SavingsGoal = require("../models/SavingsGoal");

const router = express.Router();

// GET /api/goals
router.get("/", async (req, res, next) => {
  try {
    const goals = await SavingsGoal.find().sort({ createdAt: -1 });
    res.json({ data: goals });
  } catch (err) {
    next(err);
  }
});

// POST /api/goals
router.post("/", async (req, res, next) => {
  try {
    const { name, targetAmount, currentAmount } = req.body;

    if (!name || targetAmount == null) {
      return res.status(400).json({
        error: "name and targetAmount are required",
      });
    }

    const goal = await SavingsGoal.create({
      name,
      targetAmount,
      currentAmount: currentAmount || 0,
    });

    res.status(201).json({ data: goal });
  } catch (err) {
    next(err);
  }
});

// PUT /api/goals/:id
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const goal = await SavingsGoal.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!goal) {
      return res.status(404).json({ error: "Goal not found" });
    }

    res.json({ data: goal });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/goals/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await SavingsGoal.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Goal not found" });
    }

    res.json({ message: "Goal deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

