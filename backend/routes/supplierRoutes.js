
const express = require("express");
const router = express.Router();

const {
  getSuppliers,
  getSupplierById,
  addSupplier,
  updateSupplier,
  deleteSupplier
} = require("../controllers/supplierController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All supplier routes require login
router.use(protect);

// Admin and Staff can view suppliers
router.get("/", authorizeRoles("admin", "staff"), getSuppliers);
router.get("/:id", authorizeRoles("admin", "staff"), getSupplierById);

// Only Admin can manage suppliers
router.post("/", authorizeRoles("admin"), addSupplier);
router.put("/:id", authorizeRoles("admin"), updateSupplier);
router.delete("/:id", authorizeRoles("admin"), deleteSupplier);

module.exports = router;
