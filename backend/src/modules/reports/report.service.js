
const { pool } = require("../../config/db");

// Get overall glucose summary
const getGlucoseSummary = async (userId) => {
    const result = await pool.query(
        `SELECT
            MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value), 1) AS average,
            COUNT(*) AS total
         FROM readings
         WHERE user_id = $1`,
        [userId]
    );

    const summary = result.rows[0];

    return {
        highest: summary.highest,
        lowest: summary.lowest,
        average: summary.average,
        total: Number(summary.total)
    };
};

// Get daily report
const getDailyReport = async (userId, selectedDate) => {
    const result = await pool.query(
        `SELECT
            reading_date,
            time_slot,
            glucose_value
         FROM readings
         WHERE user_id = $1
         AND reading_date = $2
         ORDER BY
            CASE time_slot
                WHEN 'Morning fasting' THEN 1
                WHEN 'After breakfast' THEN 2
                WHEN 'After lunch' THEN 3
                WHEN 'After dinner' THEN 4
            END`,
        [userId, selectedDate]
    );

    return result.rows;
};

// Get month-to-date report
const getMonthToDateReport = async (userId, selectedDate) => {
    const result = await pool.query(
        `SELECT
            MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value), 1) AS average,
            COUNT(*) AS total
         FROM readings
         WHERE user_id = $1
         AND reading_date >= DATE_TRUNC('month', $2::date)::date
         AND reading_date <= $2::date`,
        [userId, selectedDate]
    );

    const summary = result.rows[0];

    return {
        highest: summary.highest,
        lowest: summary.lowest,
        average: summary.average,
        total: Number(summary.total)
    };
};

// Get previous month report
const getPreviousMonthReport = async (userId) => {
    const result = await pool.query(
        `SELECT
            MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value), 1) AS average,
            COUNT(*) AS total
         FROM readings
         WHERE user_id = $1
         AND reading_date >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month')::date
         AND reading_date < DATE_TRUNC('month', CURRENT_DATE)::date`,
        [userId]
    );

    const summary = result.rows[0];

    return {
        highest: summary.highest,
        lowest: summary.lowest,
        average: summary.average,
        total: Number(summary.total)
    };
};

module.exports = {
    getGlucoseSummary,
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport
};
