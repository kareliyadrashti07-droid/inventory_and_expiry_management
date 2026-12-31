
const Product = require("../models/Product");
const Sale = require("../models/Sale");
const PurchaseOrder = require("../models/PurchaseOrder");
const Batch = require("../models/Batch");

// 1. INVENTORY REPORT
const getInventoryReport = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("categoryId", "categoryName")
      .sort({ productName: 1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. LOW STOCK REPORT
const getLowStockReport = async (req, res) => {
  try {
    const products = await Product.find({
      $expr: {
        $lte: ["$quantity", "$minStockLevel"]
      }
    }).sort({ quantity: 1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. EXPIRY REPORT
const getExpiryReport = async (req, res) => {
  try {
    const today = new Date();

    const batches = await Batch.find({
      quantity: { $gt: 0 }
    })
      .populate("productId", "productName productCode")
      .sort({ expiryDate: 1 });

    const filteredBatches = batches.map((batch) => {
      let expiryStatus = "safe";

      if (batch.expiryDate < today) {
        expiryStatus = "expired";
      } else {
        const daysLeft = Math.ceil(
          (batch.expiryDate - today) / (1000 * 60 * 60 * 24)
        );

        if (daysLeft <= 30) {
          expiryStatus = "expiring soon";
        }
      }

      return {
        ...batch.toObject(),
        expiryStatus
      };
    });

    res.status(200).json({
      success: true,
      count: filteredBatches.length,
      data: filteredBatches
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. SALES REPORT
const getSalesReport = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate("customerId", "customerName")
      .populate("soldBy", "name")
      .sort({ saleDate: -1 });

    const totalSales = sales.reduce(
      (total, sale) => total + sale.grandTotal,
      0
    );

    res.status(200).json({
      success: true,
      totalInvoices: sales.length,
      totalSales,
      data: sales
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 5. PURCHASE REPORT
const getPurchaseReport = async (req, res) => {
  try {
    const purchases = await PurchaseOrder.find()
      .populate("supplierId", "supplierName")
      .populate("createdBy", "name")
      .sort({ orderDate: -1 });

    const totalPurchases = purchases
      .filter((purchase) => purchase.orderStatus === "received")
      .reduce((total, purchase) => total + purchase.totalAmount, 0);

    res.status(200).json({
      success: true,
      totalPurchaseOrders: purchases.length,
      totalReceivedPurchaseAmount: totalPurchases,
      data: purchases
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getInventoryReport,
  getLowStockReport,
  getExpiryReport,
  getSalesReport,
  getPurchaseReport
};
