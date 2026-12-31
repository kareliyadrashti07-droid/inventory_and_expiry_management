const generateInvoice = require("../utils/generateInvoice");

const mongoose = require("mongoose");

const Sale = require("../models/Sale");
const Product = require("../models/Product");
const Customer = require("../models/Customer");
const Batch = require("../models/Batch");


// GET ALL SALES
const getSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate("customerId", "customerName phone")
      .populate("soldBy", "name email")
      .populate("products.productId", "productName productCode")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: sales.length,
      data: sales
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET SALE BY ID
const getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate("customerId", "customerName phone")
      .populate("soldBy", "name email")
      .populate("products.productId", "productName productCode");

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found."
      });
    }

    res.status(200).json({
      success: true,
      data: sale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// CREATE SALE
const createSale = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      customerId,
      products,
      paymentMethod
    } = req.body;

    if (!customerId || !products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Customer and at least one product are required."
      });
    }

    const allowedPayments = ["cash", "upi", "card", "bank_transfer"];

    if (!allowedPayments.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method."
      });
    }

    const customer = await Customer.findById(customerId);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found."
      });
    }

    // Combine duplicate product IDs
    const productMap = new Map();

    for (const item of products) {
      const quantity = Number(item.quantity);
      const price = Number(item.price);

      if (
        !item.productId ||
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        !Number.isFinite(price) ||
        price < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter valid product, quantity and price."
        });
      }

      const id = String(item.productId);

      if (productMap.has(id)) {
        const existing = productMap.get(id);

        if (existing.price !== price) {
          return res.status(400).json({
            success: false,
            message: "Duplicate product entries must have the same price."
          });
        }

        existing.quantity += quantity;
      } else {
        productMap.set(id, {
          productId: item.productId,
          quantity,
          price
        });
      }
    }

    const saleProducts = Array.from(productMap.values());
    const saleItems = [];
    let grandTotal = 0;

    await session.withTransaction(async () => {
      for (const item of saleProducts) {
        const product = await Product.findById(item.productId).session(session);

        if (!product) {
          const error = new Error("Product not found.");
          error.statusCode = 404;
          throw error;
        }

        if (product.quantity < item.quantity) {
          const error = new Error(
            `Insufficient product stock for ${product.productName}.`
          );
          error.statusCode = 400;
          throw error;
        }

        // FEFO: use the batch that expires first
        const batches = await Batch.find({
          productId: item.productId,
          status: "active",
          quantity: { $gt: 0 },
          expiryDate: { $gt: new Date() }
        })
          .sort({ expiryDate: 1, createdAt: 1 })
          .session(session);

        const availableStock = batches.reduce(
          (total, batch) => total + batch.quantity,
          0
        );

        if (availableStock < item.quantity) {
          const error = new Error(
            `Insufficient valid batch stock for ${product.productName}.`
          );
          error.statusCode = 400;
          throw error;
        }

        let remainingQuantity = item.quantity;

        for (const batch of batches) {
          if (remainingQuantity <= 0) break;

          const deductQuantity = Math.min(
            batch.quantity,
            remainingQuantity
          );

          batch.quantity -= deductQuantity;

          if (batch.quantity === 0) {
            batch.status = "depleted";
          }

          await batch.save({ session });

          remainingQuantity -= deductQuantity;
        }

        // Reduce total product stock
        product.quantity -= item.quantity;
        await product.save({ session });

        const itemTotal = item.quantity * item.price;
        grandTotal += itemTotal;

        saleItems.push({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          total: itemTotal
        });
      }

      await Sale.create(
        [{
          invoiceNumber: generateInvoice(),
          customerId,
          products: saleItems,
          grandTotal,
          paymentMethod,
          soldBy: req.user._id,
          saleDate: new Date()
        }],
        { session }
      );
    });

    res.status(201).json({
      success: true,
      message: "Sale created successfully and stock updated.",
      grandTotal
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
  getSales,
  getSaleById,
  createSale
};
