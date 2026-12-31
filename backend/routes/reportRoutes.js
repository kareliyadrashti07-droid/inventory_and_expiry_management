
const express = require("express");
const router = express.Router();

const {
  getInventoryReport,
  getLowStockReport,
  getExpiryReport,
  getSalesReport,
  getPurchaseReport
} = require("../controllers/reportController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All report routes require login
router.use(protect);

// Admin and Staff can view reports
router.get("/inventory", authorizeRoles("admin", "staff"), getInventoryReport);

router.get("/low-stock", authorizeRoles("admin", "staff"), getLowStockReport);

router.get("/expiry", authorizeRoles("admin", "staff"), getExpiryReport);

router.get("/sales", authorizeRoles("admin", "staff"), getSalesReport);

router.get("/purchase", authorizeRoles("admin", "staff"), getPurchaseReport);

module.exports = router;
