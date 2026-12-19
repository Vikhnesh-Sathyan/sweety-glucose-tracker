
const { pool } = require("../../config/db");

// Add a new glucose reading
const createReading = async (userId, readingData) => {
    const { reading_date, time_slot, glucose_value } = readingData;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Lock the user's row to prevent concurrent reading changes
        await client.query(
            "SELECT id FROM users WHERE id = $1 FOR UPDATE",
            [userId]
        );

        // Check duplicate time slot
        const existingReading = await client.query(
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

        // Check daily reading limit
        const dailyCount = await client.query(
            `SELECT COUNT(*) FROM readings
             WHERE user_id = $1
             AND reading_date = $2`,
            [userId, reading_date]
        );

        if (Number(dailyCount.rows[0].count) >= 4) {
            throw new Error("You can add only 4 readings per day.");
        }

        // Insert reading
        const result = await client.query(
            `INSERT INTO readings
             (user_id, reading_date, time_slot, glucose_value)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [userId, reading_date, time_slot, glucose_value]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");

        if (error.code === "23505") {
            throw new Error(
                `You already have an ${time_slot} reading for this date.`
            );
        }

        throw error;
    } finally {
        client.release();
    }
};

// Get all readings for logged-in user
const getReadings = async (userId) => {
    const result = await pool.query(
        `SELECT
            id,
            user_id,
            TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,
            time_slot,
            glucose_value,
            created_at
         FROM readings
         WHERE user_id = $1
         ORDER BY reading_date DESC, created_at DESC`,
        [userId]
    );

    return result.rows;
};

// Get one reading belonging to logged-in user
const getReadingById = async (userId, readingId) => {
    const result = await pool.query(
        `SELECT
            id,
            user_id,
            TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,
            time_slot,
            glucose_value,
            created_at
         FROM readings
         WHERE id = $1 AND user_id = $2`,
        [readingId, userId]
    );

    return result.rows[0];
};

// Update a reading
const updateReading = async (userId, readingId, readingData) => {
    const { reading_date, time_slot, glucose_value } = readingData;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Lock the user's row
        await client.query(
            "SELECT id FROM users WHERE id = $1 FOR UPDATE",
            [userId]
        );

        // Check whether the reading belongs to this user
        const currentReading = await client.query(
            `SELECT id, reading_date
             FROM readings
             WHERE id = $1 AND user_id = $2`,
            [readingId, userId]
        );

        if (currentReading.rows.length === 0) {
            throw new Error("Reading not found.");
        }

        // Check duplicate time slot, excluding current reading
        const existingReading = await client.query(
            `SELECT id FROM readings
             WHERE user_id = $1
             AND reading_date = $2
             AND time_slot = $3
             AND id != $4`,
            [userId, reading_date, time_slot, readingId]
        );

        if (existingReading.rows.length > 0) {
            throw new Error(
                `You already have an ${time_slot} reading for this date.`
            );
        }

        // Check daily limit for the new date
        const dailyCount = await client.query(
            `SELECT COUNT(*) FROM readings
             WHERE user_id = $1
             AND reading_date = $2`,
            [userId, reading_date]
        );

        const count = Number(dailyCount.rows[0].count);

        const currentDate = currentReading.rows[0].reading_date
            .toISOString()
            .slice(0, 10);

        const isSameDate = currentDate === reading_date;

        if (count >= 4 && !isSameDate) {
            throw new Error("You can add only 4 readings per day.");
        }

        // Update reading
        const result = await client.query(
            `UPDATE readings
             SET reading_date = $1,
                 time_slot = $2,
                 glucose_value = $3
             WHERE id = $4 AND user_id = $5
             RETURNING *`,
            [reading_date, time_slot, glucose_value, readingId, userId]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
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
