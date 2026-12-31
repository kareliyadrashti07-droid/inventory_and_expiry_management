
const express = require("express");
const router = express.Router();

const {
  getSales,
  getSaleById,
  createSale
} = require("../controllers/salesController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All sales routes require login
router.use(protect);

// Admin and Staff can view all sales
router.get("/", authorizeRoles("admin", "staff"), getSales);

// Admin and Staff can view a particular sale
router.get("/:id", authorizeRoles("admin", "staff"), getSaleById);

// Admin and Staff can create a sale
router.post("/", authorizeRoles("admin", "staff"), createSale);

module.exports = router;
