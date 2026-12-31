
const mongoose = require("mongoose");
const PurchaseOrder = require("../models/PurchaseOrder");
const Supplier = require("../models/Supplier");
const Product = require("../models/Product");
const Batch = require("../models/Batch");
const generateOrderNumber = require("../utils/generateOrderNumber");

// 1. Get all purchase orders
const getPurchases = async (req, res) => {
  try {
    const purchases = await PurchaseOrder.find()
      .populate("supplierId", "supplierName phone")
      .populate("createdBy", "name email")
      .populate("items.productId", "productName productCode")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: purchases.length,
      purchases
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Get single purchase order
const getPurchaseById = async (req, res) => {
  try {
    const purchase = await PurchaseOrder.findById(req.params.id)
      .populate("supplierId", "supplierName phone")
      .populate("createdBy", "name email")
      .populate("items.productId", "productName productCode");

    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: "Purchase order not found."
      });
    }

    res.status(200).json({
      success: true,
      purchase
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. Create purchase order
const createPurchase = async (req, res) => {
  try {
    const { supplierId, items } = req.body;

    if (!supplierId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Supplier and purchase items are required."
      });
    }

    const supplier = await Supplier.findById(supplierId);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found."
      });
    }

    let totalAmount = 0;
    const purchaseItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.productId}`
        });
      }

      if (
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0 ||
        !Number.isFinite(item.price) ||
        item.price < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Each item needs a positive quantity and valid price."
        });
      }

      const itemTotal = item.quantity * item.price;
      totalAmount += itemTotal;

      purchaseItems.push({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        total: itemTotal
      });
    }

    const purchase = await PurchaseOrder.create({
      supplierId,
      items: purchaseItems,
      totalAmount,
      orderStatus: "pending",
      orderDate: new Date(),
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Purchase order created successfully!",
      purchase
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. Update purchase order status
const updatePurchaseStatus = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { orderStatus } = req.body;

    if (!["pending", "received", "cancelled"].includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid purchase order status."
      });
    }

    let updatedPurchase;

    await session.withTransaction(async () => {
      const purchase = await PurchaseOrder.findById(req.params.id)
        .session(session);

      if (!purchase) {
        const error = new Error("Purchase order not found.");
        error.statusCode = 404;
        throw error;
      }

      // Do not process an already completed order again
      if (purchase.orderStatus !== "pending") {
        const error = new Error("Only pending orders can be updated.");
        error.statusCode = 400;
        throw error;
      }

      if (orderStatus === "received") {
        for (const item of purchase.items) {
          const product = await Product.findById(item.productId)
            .session(session);

          if (!product) {
            const error = new Error("A product in this purchase was not found.");
            error.statusCode = 404;
            throw error;
          }

          // Update total product stock
          product.quantity += item.quantity;
          await product.save({ session });

          // Create a batch for expiry tracking
          await Batch.create([{
            productId: product._id,
            batchNumber: `PUR-${purchase._id}-${product._id}`,
            manufacturingDate: product.manufacturingDate,
            expiryDate: product.expiryDate,
            quantity: item.quantity,
            purchasePrice: item.price,
            status: "active"
          }], { session });
        }
      }

      purchase.orderStatus = orderStatus;
      await purchase.save({ session });

      updatedPurchase = purchase;
    });

    res.status(200).json({
      success: true,
      message: `Purchase order ${orderStatus} successfully!`,
      purchase: updatedPurchase
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message
    });
  } finally {
    await session.endSession();
  }
};

module.exports = {
  getPurchases,
  getPurchaseById,
  createPurchase,
  updatePurchaseStatus
};
