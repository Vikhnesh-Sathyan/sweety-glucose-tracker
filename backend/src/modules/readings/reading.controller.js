
const {
    createReading,
    getReadings,
    getReadingById,
    updateReading,
    deleteReading
} = require("./reading.service");

const { validateReading } = require("./reading.validation");

// Validate reading ID
const isValidId = (id) => {
    return /^\d+$/.test(id) && Number(id) > 0;
};

// Create reading
const addReading = async (req, res) => {
    try {
        const validationError = validateReading(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const reading = await createReading(req.user.id, req.body);

        return res.status(201).json({
            success: true,
            message: "Glucose reading added successfully.",
            data: reading
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get all readings
const getAllReadings = async (req, res) => {
    try {
        const readings = await getReadings(req.user.id);

        return res.status(200).json({
            success: true,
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

// Get reading by ID
const getSingleReading = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reading ID."
            });
        }

        const reading = await getReadingById(
            req.user.id,
            Number(req.params.id)
        );

        if (!reading) {
            return res.status(404).json({
                success: false,
                message: "Reading not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: reading
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update reading
const editReading = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reading ID."
            });
        }

        const validationError = validateReading(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const reading = await updateReading(
            req.user.id,
            Number(req.params.id),
            req.body
        );

        if (!reading) {
            return res.status(404).json({
                success: false,
                message: "Reading not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Reading updated successfully.",
            data: reading
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete reading
const removeReading = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid reading ID."
            });
        }

        const reading = await deleteReading(
            req.user.id,
            Number(req.params.id)
        );

        if (!reading) {
            return res.status(404).json({
                success: false,
                message: "Reading not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Reading deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addReading,
    getAllReadings,
    getSingleReading,
    editReading,
    removeReading
};
