const mongoose = require("mongoose");

const SavingsGoalSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: false,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    targetAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    currentAmount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SavingsGoal", SavingsGoalSchema);

