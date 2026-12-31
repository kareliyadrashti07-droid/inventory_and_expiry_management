
const express = require("express");
const router = express.Router();

const {
  getUsers,
  addStaff,
  updateStaff,
  deleteStaff
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { validateUser } = require("../validators/userValidator");

// All routes require Admin login
router.use(protect, authorizeRoles("admin"));

// Get all users
router.get("/", getUsers);

// Add Staff
router.post("/", addStaff);

// Update Staff
router.put("/:id", updateStaff);

// Delete Staff
router.delete("/:id", deleteStaff);

module.exports = router;
