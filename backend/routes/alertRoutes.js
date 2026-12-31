
const express = require("express");
const router = express.Router();

const { getAlerts } = require("../controllers/alertController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All alert routes require login
router.use(protect);

// Admin and Staff can view alerts
router.get("/", authorizeRoles("admin", "staff"), getAlerts);

module.exports = router;
