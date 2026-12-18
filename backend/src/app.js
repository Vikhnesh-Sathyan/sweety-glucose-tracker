
const express = require("express");
const cors = require("cors");

const app = express();

// Import routes
const authRoutes = require("./modules/auth/auth.routes");
const readingRoutes = require("./modules/readings/reading.routes");
const reportRoutes = require("./modules/reports/report.routes");

// Global middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sweety API is running"
    });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/readings", readingRoutes);
app.use("/api/reports", reportRoutes);

module.exports = app;
