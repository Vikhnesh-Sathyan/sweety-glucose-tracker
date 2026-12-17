
const validateReading = ({ reading_date, time_slot, glucose_value }) => {
    // Check required fields
    if (!reading_date || !time_slot || glucose_value === undefined || glucose_value === null || glucose_value === "") {
        return "All fields are required.";
    }

    // Validate date format
    if (
        typeof reading_date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(reading_date)
    ) {
        return "Please enter a valid date.";
    }

    const date = new Date(`${reading_date}T00:00:00.000Z`);

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== reading_date
    ) {
        return "Please enter a valid date.";
    }

    // Check future date
    const today = new Date().toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata"
    });

    if (reading_date > today) {
        return "Date cannot be in the future.";
    }

    // Validate time slot
    const validSlots = [
        "Morning fasting",
        "After breakfast",
        "After lunch",
        "After dinner"
    ];

    if (!validSlots.includes(time_slot)) {
        return "Please select a valid time slot.";
    }

    // Validate glucose value
    const value = Number(glucose_value);

    if (!Number.isInteger(value)) {
        return "Glucose value must be a whole number.";
    }

    if (value < 40 || value > 600) {
        return "Value must be between 40 and 600 mg/dl.";
    }

    return null;
};

module.exports = {
    validateReading
};
