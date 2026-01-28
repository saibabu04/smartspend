const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const expensesRouter = require("./routes/expenses");
const budgetsRouter = require("./routes/budgets");
const goalsRouter = require("./routes/goals");
const analyticsRouter = require("./routes/analytics");
const reportsRouter = require("./routes/reports");

const app = express();

// ✅ Connect to MongoDB
connectDB();

// ✅ Allow your frontend domain (and localhost for testing)
app.use(
  cors({
    origin: [
      "https://smartspend-app.onrender.com", // deployed frontend (Render)
      "http://localhost:3000", // local development
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ✅ Parse incoming JSON requests
app.use(express.json());

// ✅ Health check
app.get("/", (req, res) => {
  res.send("✅ SmartSpend backend is running successfully!");
});

// ✅ API routes
app.use("/api/expenses", expensesRouter);
app.use("/api/budgets", budgetsRouter);
app.use("/api/goals", goalsRouter);
app.use("/api/analytics", analyticsRouter);
app.use("/api/reports", reportsRouter);

// ✅ Not found handler
app.use((req, res, next) => {
  res.status(404).json({ error: "Not found" });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// ✅ Use Render's dynamic port
const PORT = process.env.PORT || 5000;

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});