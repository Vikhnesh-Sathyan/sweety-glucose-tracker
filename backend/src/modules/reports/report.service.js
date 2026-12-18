
const { pool } = require("../../config/db");

// Reusable summary formatter
const formatSummary = (summary) => ({
    highest: summary.highest === null ? null : Number(summary.highest),
    lowest: summary.lowest === null ? null : Number(summary.lowest),
    average: summary.average === null ? null : Number(summary.average),
    total: Number(summary.total)
});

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

    return formatSummary(result.rows[0]);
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

    return formatSummary(result.rows[0]);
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
         AND reading_date >= (
            DATE_TRUNC(
                'month',
                (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata') - INTERVAL '1 month'
            )::date
         )
         AND reading_date < (
            DATE_TRUNC(
                'month',
                CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata'
            )::date
         )`,
        [userId]
    );

    return formatSummary(result.rows[0]);
};

module.exports = {
    getGlucoseSummary,
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport
};
