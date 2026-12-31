
const validateProduct = (req, res, next) => {
  const {
    productName,
    productCode,
    categoryId,
    purchasePrice,
    sellingPrice,
    quantity,
    minStockLevel,
    manufacturingDate,
    expiryDate
  } = req.body;

  // Product name
  if (!productName || !productName.trim()) {
    return res.status(400).json({
      success: false,
      message: "Product name is required."
    });
  }

  // Product code
  if (!productCode || !productCode.trim()) {
    return res.status(400).json({
      success: false,
      message: "Product code is required."
    });
  }

  // Category
  if (!categoryId) {
    return res.status(400).json({
      success: false,
      message: "Category is required."
    });
  }

  // Price validation
  if (
    !Number.isFinite(Number(purchasePrice)) ||
    Number(purchasePrice) < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid purchase price."
    });
  }

  if (
    !Number.isFinite(Number(sellingPrice)) ||
    Number(sellingPrice) < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid selling price."
    });
  }

  if (Number(sellingPrice) < Number(purchasePrice)) {
    return res.status(400).json({
      success: false,
      message: "Selling price should not be less than purchase price."
    });
  }

  // Quantity validation
  if (
    quantity !== undefined &&
    (!Number.isInteger(Number(quantity)) || Number(quantity) < 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be a non-negative whole number."
    });
  }

  if (
    minStockLevel !== undefined &&
    (!Number.isInteger(Number(minStockLevel)) || Number(minStockLevel) < 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Minimum stock level must be a non-negative whole number."
    });
  }

  // Date validation
  if (manufacturingDate && expiryDate) {
    const manufacture = new Date(manufacturingDate);
    const expiry = new Date(expiryDate);

    if (
      Number.isNaN(manufacture.getTime()) ||
      Number.isNaN(expiry.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter valid manufacturing and expiry dates."
      });
    }

    if (expiry <= manufacture) {
      return res.status(400).json({
        success: false,
        message: "Expiry date must be after manufacturing date."
      });
    }
  }

  next();
};

module.exports = { validateProduct };
