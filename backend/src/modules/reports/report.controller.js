
const {
    getGlucoseSummary,
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport
} = require("./report.service");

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

        if (!date) {
            return res.status(400).json({
                success: false,
                message: "Please select a date."
            });
        }

        const readings = await getDailyReport(
            req.user.id,
            date
        );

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

        if (!date) {
            return res.status(400).json({
                success: false,
                message: "Please select a date."
            });
        }

        const report = await getMonthToDateReport(
            req.user.id,
            date
        );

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
