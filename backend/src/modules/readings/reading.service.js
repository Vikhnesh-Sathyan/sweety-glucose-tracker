
const { pool } = require("../../config/db");

// Add a new glucose reading
const createReading = async (userId, readingData) => {
    const { reading_date, time_slot, glucose_value } = readingData;

    // Check whether the user already has this time slot on this date
    const existingReading = await pool.query(
        `SELECT id FROM readings
         WHERE user_id = $1
         AND reading_date = $2
         AND time_slot = $3`,
        [userId, reading_date, time_slot]
    );

    if (existingReading.rows.length > 0) {
        throw new Error(
            `You already have an ${time_slot} reading for this date.`
        );
    }

    // Check maximum 4 readings per day
    const dailyCount = await pool.query(
        `SELECT COUNT(*) FROM readings
         WHERE user_id = $1
         AND reading_date = $2`,
        [userId, reading_date]
    );

    if (Number(dailyCount.rows[0].count) >= 4) {
        throw new Error("You can add only 4 readings per day.");
    }

    // Insert reading
    const result = await pool.query(
        `INSERT INTO readings
         (user_id, reading_date, time_slot, glucose_value)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [userId, reading_date, time_slot, glucose_value]
    );

    return result.rows[0];
};

// Get all readings for logged-in user
const getReadings = async (userId) => {
    const result = await pool.query(
        `SELECT * FROM readings
         WHERE user_id = $1
         ORDER BY reading_date DESC, created_at DESC`,
        [userId]
    );

    return result.rows;
};

// Get one reading belonging to logged-in user
const getReadingById = async (userId, readingId) => {
    const result = await pool.query(
        `SELECT * FROM readings
         WHERE id = $1 AND user_id = $2`,
        [readingId, userId]
    );

    return result.rows[0];
};

// Update a reading
const updateReading = async (userId, readingId, readingData) => {
    const { reading_date, time_slot, glucose_value } = readingData;

    const result = await pool.query(
        `UPDATE readings
         SET reading_date = $1,
             time_slot = $2,
             glucose_value = $3
         WHERE id = $4 AND user_id = $5
         RETURNING *`,
        [reading_date, time_slot, glucose_value, readingId, userId]
    );

    return result.rows[0];
};

// Delete a reading
const deleteReading = async (userId, readingId) => {
    const result = await pool.query(
        `DELETE FROM readings
         WHERE id = $1 AND user_id = $2
         RETURNING id`,
        [readingId, userId]
    );

    return result.rows[0];
};

module.exports = {
    createReading,
    getReadings,
    getReadingById,
    updateReading,
    deleteReading
};
