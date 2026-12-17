
const validateSignup = ({ name, email, password }) => {
    if (!name || !email || !password) {
        return "All fields are required.";
    }

    if (typeof name !== "string" || name.trim().length < 2) {
        return "Name must contain at least 2 characters.";
    }

    if (typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return "Please enter a valid email address.";
    }

    if (typeof password !== "string" || password.length < 6) {
        return "Password must contain at least 6 characters.";
    }

    return null;
};

const validateLogin = ({ email, password }) => {
    if (!email || !password) {
        return "Email and password are required.";
    }

    if (typeof email !== "string" || typeof password !== "string") {
        return "Invalid login details.";
    }

    return null;
};

module.exports = {
    validateSignup,
    validateLogin
};
