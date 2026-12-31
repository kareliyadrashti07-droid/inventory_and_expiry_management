
const express = require("express");
const router = express.Router();

const {
  getCustomers,
  getCustomerById,
  addCustomer,
  updateCustomer,
  deleteCustomer
} = require("../controllers/customerController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All customer routes require login
router.use(protect);

// Admin and Staff can view customers
router.get("/", authorizeRoles("admin", "staff"), getCustomers);
router.get("/:id", authorizeRoles("admin", "staff"), getCustomerById);

// Admin and Staff can manage customers
router.post("/", authorizeRoles("admin", "staff"), addCustomer);
router.put("/:id", authorizeRoles("admin", "staff"), updateCustomer);
router.delete("/:id", authorizeRoles("admin"), deleteCustomer);

module.exports = router;
