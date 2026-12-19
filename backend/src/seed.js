require("dotenv").config();

const bcrypt = require("bcryptjs");
const { pool } = require("./config/db");

const demoUser = {
  name: "Demo User",
  email: "demo@sweety.com",
  password: "Demo123"
};

async function seed() {
  try {
    const passwordHash = await bcrypt.hash(demoUser.password, 10);

    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email
       RETURNING id`,
      [demoUser.name, demoUser.email, passwordHash]
    );

    const userId = result.rows[0].id;

const sampleReadings = [
  ["Morning fasting", 95],
  ["After breakfast", 128],
  ["After lunch", 142],
  ["After dinner", 119]
];

for (const [timeSlot, glucoseValue] of sampleReadings) {
  await pool.query(
    `INSERT INTO readings (user_id, reading_date, time_slot, glucose_value)
     VALUES ($1, CURRENT_DATE, $2, $3)
     ON CONFLICT (user_id, reading_date, time_slot) DO NOTHING`,
    [userId, timeSlot, glucoseValue]
  );
}

console.log("Demo user and sample readings are ready.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await pool.end();
  }
}

seed();