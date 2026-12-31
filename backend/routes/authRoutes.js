
const express = require("express");

const router = express.Router();
const { validateLogin } = require("../validators/authValidator");

const {
    loginUser
} = require("../controllers/authController");

// Login API
router.post("/login", loginUser);

module.exports = router;
