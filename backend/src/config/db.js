
const { Pool } = require("pg");

console.log("DB USER:", process.env.DB_USER);
console.log("DB NAME:", process.env.DB_NAME);
console.log("DB PASSWORD EXISTS:", Boolean(process.env.DB_PASSWORD));

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

const connectDB = async () => {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("PostgreSQL Connected Successfully");
        console.log("Database Time:", result.rows[0].now);

    } catch (error) {
        console.error("PostgreSQL Connection Failed:", error.message);
        throw error;
    }
};

module.exports = { pool, connectDB };
