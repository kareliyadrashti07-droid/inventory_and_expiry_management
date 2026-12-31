
const express = require("express");
const router = express.Router();

const {
  getPurchases,
  getPurchaseById,
  createPurchase,
  updatePurchaseStatus
} = require("../controllers/purchaseController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { validatePurchase } = require("../validators/purchaseValidator");

// All purchase routes require login
router.use(protect);

// Admin and Staff can view purchase orders
router.get("/", authorizeRoles("admin", "staff"), getPurchases);

router.get("/:id", authorizeRoles("admin", "staff"), getPurchaseById);

// Admin and Staff can create purchase orders
router.post("/", authorizeRoles("admin", "staff"), createPurchase);

// Only Admin can receive or cancel purchase orders
router.patch(
  "/:id/status",
  authorizeRoles("admin"),
  updatePurchaseStatus
);

module.exports = router;
