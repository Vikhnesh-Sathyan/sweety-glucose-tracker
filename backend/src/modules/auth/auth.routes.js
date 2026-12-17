
const express = require("express");

const router = express.Router();

const {
    signup,
    login
} = require("./auth.controller");

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

module.exports = router;
