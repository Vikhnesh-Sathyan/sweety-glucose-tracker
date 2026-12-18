
const validateReportDate = (date) => {
    if (!date) {
        return "Please select a date.";
    }

    if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        return "Please enter a valid date.";
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`);

    if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== date
    ) {
        return "Please enter a valid date.";
    }

    const today = new Date().toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata"
    });

    if (date > today) {
        return "Date cannot be in the future.";
    }

    return null;
};

module.exports = { validateReportDate };
