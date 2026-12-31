
const mongoose = require("mongoose");

const validatePurchase = (req, res, next) => {
  const { supplierId, items } = req.body;

  // Supplier validation
  if (!supplierId || !mongoose.Types.ObjectId.isValid(supplierId)) {
    return res.status(400).json({
      success: false,
      message: "Valid supplier ID is required."
    });
  }

  // Items validation
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "At least one purchase item is required."
    });
  }

  for (const item of items) {
    if (
      !item.productId ||
      !mongoose.Types.ObjectId.isValid(item.productId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Every item must have a valid product ID."
      });
    }

    if (
      !Number.isInteger(Number(item.quantity)) ||
      Number(item.quantity) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Product quantity must be a positive whole number."
      });
    }

    if (
      !Number.isFinite(Number(item.price)) ||
      Number(item.price) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid purchase price."
      });
    }
  }

  next();
};

module.exports = { validatePurchase };
