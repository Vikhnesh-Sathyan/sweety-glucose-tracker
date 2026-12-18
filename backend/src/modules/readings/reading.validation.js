const validateReading = ({ reading_date, time_slot, glucose_value }) => {
    if (!reading_date || !time_slot) {
        return "All fields are required.";
    }

    if (
        glucose_value === undefined ||
        glucose_value === null ||
        glucose_value === ""
    ) {
        return "Please enter a glucose value.";
    }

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

    const today = new Date().toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata"
    });

    if (reading_date > today) {
        return "Date cannot be in the future.";
    }

    const validSlots = [
        "Morning fasting",
        "After breakfast",
        "After lunch",
        "After dinner"
    ];

    if (!validSlots.includes(time_slot)) {
        return "Please select a valid time slot.";
    }

    const value = Number(glucose_value);

    if (!Number.isInteger(value) || value < 40 || value > 600) {
        return "Value must be between 40 and 600 mg/dl.";
    }

    return null;
};

module.exports = { validateReading };