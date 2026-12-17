
const {
    registerUser,
    loginUser
} = require("./auth.service");

const {
    validateSignup,
    validateLogin
} = require("./auth.validation");

// Signup controller
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        const validationError = validateSignup({
            name,
            email,
            password
        });

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        // Call service
        const user = await registerUser(
            name.trim(),
            email.trim().toLowerCase(),
            password
        );

        return res.status(201).json({
            success: true,
            message: "Account created successfully.",
            data: user
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Login controller
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        const validationError = validateLogin({
            email,
            password
        });

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        // Call service
        const result = await loginUser(
            email.trim().toLowerCase(),
            password
        );

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            data: result
        });

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    signup,
    login
};
