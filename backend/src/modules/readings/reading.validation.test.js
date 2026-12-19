
const { validateReading } = require("./reading.validation");

describe("validateReading", () => {
    const validReading = {
        reading_date: "2026-12-19",
        time_slot: "Morning fasting",
        glucose_value: 120
    };

    test("should accept a valid reading", () => {
        expect(validateReading(validReading)).toBe(null);
    });

    test("should reject missing glucose value", () => {
        const reading = {
            ...validReading,
            glucose_value: ""
        };

        expect(validateReading(reading)).toBe(
            "Please enter a glucose value."
        );
    });

    test("should reject glucose below 40", () => {
        const reading = {
            ...validReading,
            glucose_value: 30
        };

        expect(validateReading(reading)).toBe(
            "Value must be between 40 and 600 mg/dl."
        );
    });

    test("should reject glucose above 600", () => {
        const reading = {
            ...validReading,
            glucose_value: 650
        };

        expect(validateReading(reading)).toBe(
            "Value must be between 40 and 600 mg/dl."
        );
    });

    test("should reject decimal glucose values", () => {
        const reading = {
            ...validReading,
            glucose_value: 120.5
        };

        expect(validateReading(reading)).toBe(
            "Value must be between 40 and 600 mg/dl."
        );
    });

    test("should reject future dates", () => {
        const reading = {
            ...validReading,
            reading_date: "2099-12-19"
        };

        expect(validateReading(reading)).toBe(
            "Date cannot be in the future."
        );
    });

    test("should reject invalid time slots", () => {
        const reading = {
            ...validReading,
            time_slot: "Night"
        };

        expect(validateReading(reading)).toBe(
            "Please select a valid time slot."
        );
    });

    test("should reject invalid date format", () => {
        const reading = {
            ...validReading,
            reading_date: "19-12-2026"
        };

        expect(validateReading(reading)).toBe(
            "Please enter a valid date."
        );
    });

    test("should reject missing time slot", () => {
        const reading = {
            ...validReading,
            time_slot: ""
        };

        expect(validateReading(reading)).toBe(
            "All fields are required."
        );
    });

    test("should reject invalid calendar date", () => {
        const reading = {
            ...validReading,
            reading_date: "2026-02-30"
        };

        expect(validateReading(reading)).toBe(
            "Please enter a valid date."
        );
    });
});
