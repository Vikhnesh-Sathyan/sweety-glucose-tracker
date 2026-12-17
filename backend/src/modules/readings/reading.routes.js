
const express = require("express");

const router = express.Router();

const {
    addReading,
    getAllReadings,
    getSingleReading,
    editReading,
    removeReading
} = require("./reading.controller");

const authMiddleware = require("../../middleware/auth.middleware");

// Protect all reading routes
router.use(authMiddleware);

// Create a reading
router.post("/", addReading);

// Get all readings
router.get("/", getAllReadings);

// Get one reading
router.get("/:id", getSingleReading);

// Update a reading
router.put("/:id", editReading);

// Delete a reading
router.delete("/:id", removeReading);

module.exports = router;
