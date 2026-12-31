
const express = require("express");
const router = express.Router();

const {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All routes require login
router.use(protect);

// Admin and Staff can view categories
router.get("/", authorizeRoles("admin", "staff"), getCategories);

// Only Admin can manage categories
router.post("/", authorizeRoles("admin"), addCategory);
router.put("/:id", authorizeRoles("admin"), updateCategory);
router.delete("/:id", authorizeRoles("admin"), deleteCategory);

module.exports = router;
