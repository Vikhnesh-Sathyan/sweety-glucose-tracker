
const express = require("express");

const router = express.Router();

const {
    getSummary,
    getDaily,
    getMonthToDate,
    getPreviousMonth
} = require("./report.controller");

const authMiddleware = require("../../middleware/auth.middleware");

// Protect all report routes
router.use(authMiddleware);

// Overall summary
router.get("/summary", getSummary);

// Daily report
router.get("/daily", getDaily);

// Month-to-date report
router.get("/month-to-date", getMonthToDate);

// Previous month report
router.get("/previous-month", getPreviousMonth);

module.exports = router;
