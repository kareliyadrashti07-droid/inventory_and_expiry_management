
const Product = require("../models/Product");
const Category = require("../models/Category");

// 1. Get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("categoryId", "categoryName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Get single product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("categoryId", "categoryName");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found."
      });
    }

    res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. Add product
const addProduct = async (req, res) => {
  try {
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

    if (
      !productName ||
      !productCode ||
      !categoryId ||
      purchasePrice === undefined ||
      sellingPrice === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required product fields."
      });
    }

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found."
      });
    }

    const existingProduct = await Product.findOne({
      productCode: productCode.trim()
    });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product code already exists."
      });
    }

    if (
      manufacturingDate &&
      expiryDate &&
      new Date(expiryDate) <= new Date(manufacturingDate)
    ) {
      return res.status(400).json({
        success: false,
        message: "Expiry date must be after manufacturing date."
      });
    }

    const product = await Product.create({
      productName,
      productCode: productCode.trim(),
      categoryId,
      purchasePrice,
      sellingPrice,
      quantity: quantity ?? 0,
      minStockLevel: minStockLevel ?? 5,
      manufacturingDate,
      expiryDate
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully!",
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. Update product
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found."
      });
    }

    const {
      productName,
      productCode,
      categoryId,
      purchasePrice,
      sellingPrice,
      quantity,
      minStockLevel,
      manufacturingDate,
      expiryDate,
      status
    } = req.body;

    if (categoryId) {
      const category = await Category.findById(categoryId);

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found."
        });
      }

      product.categoryId = categoryId;
    }

    if (productCode) {
      const existingProduct = await Product.findOne({
        productCode: productCode.trim(),
        _id: { $ne: product._id }
      });

      if (existingProduct) {
        return res.status(400).json({
          success: false,
          message: "Product code already exists."
        });
      }

      product.productCode = productCode.trim();
    }

    const newManufacturingDate =
      manufacturingDate ?? product.manufacturingDate;

    const newExpiryDate = expiryDate ?? product.expiryDate;

    if (
      newManufacturingDate &&
      newExpiryDate &&
      new Date(newExpiryDate) <= new Date(newManufacturingDate)
    ) {
      return res.status(400).json({
        success: false,
        message: "Expiry date must be after manufacturing date."
      });
    }

    if (productName !== undefined) product.productName = productName;
    if (purchasePrice !== undefined) product.purchasePrice = purchasePrice;
    if (sellingPrice !== undefined) product.sellingPrice = sellingPrice;
    if (quantity !== undefined) product.quantity = quantity;
    if (minStockLevel !== undefined) product.minStockLevel = minStockLevel;
    if (manufacturingDate !== undefined) {
      product.manufacturingDate = manufacturingDate;
    }
    if (expiryDate !== undefined) product.expiryDate = expiryDate;
    if (status !== undefined) product.status = status;

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully!",
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 5. Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found."
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct
};
