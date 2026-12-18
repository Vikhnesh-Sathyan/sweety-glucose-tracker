
const {
    getGlucoseSummary,
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport
} = require("./report.service");

const { validateReportDate } = require("./report.validation");

// Overall summary
const getSummary = async (req, res) => {
    try {
        const summary = await getGlucoseSummary(req.user.id);

        return res.status(200).json({
            success: true,
            data: summary
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Daily report
const getDaily = async (req, res) => {
    try {
        const { date } = req.query;

        const validationError = validateReportDate(date);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const readings = await getDailyReport(req.user.id, date);

        return res.status(200).json({
            success: true,
            date,
            count: readings.length,
            data: readings
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Month-to-date report
const getMonthToDate = async (req, res) => {
    try {
        const { date } = req.query;

        const validationError = validateReportDate(date);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const report = await getMonthToDateReport(req.user.id, date);

        return res.status(200).json({
            success: true,
            date,
            data: report
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Previous month report
const getPreviousMonth = async (req, res) => {
    try {
        const report = await getPreviousMonthReport(req.user.id);

        return res.status(200).json({
            success: true,
            data: report
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getSummary,
    getDaily,
    getMonthToDate,
    getPreviousMonth
};
