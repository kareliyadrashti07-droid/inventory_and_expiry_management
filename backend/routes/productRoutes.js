
const express = require("express");
const router = express.Router();
const { validateProduct } = require("../validators/productValidator");

const {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All product routes require login
router.use(protect);

// Admin and Staff can view products
router.get("/", authorizeRoles("admin", "staff"), getProducts);
router.get("/:id", authorizeRoles("admin", "staff"), getProductById);

// Only Admin can manage products
router.post("/", authorizeRoles("admin"), addProduct);
router.put("/:id", authorizeRoles("admin"), updateProduct);
router.delete("/:id", authorizeRoles("admin"), deleteProduct);

module.exports = router;
