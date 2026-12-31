
const Product = require("../models/Product");
const Batch = require("../models/Batch");

// GET ALL ALERTS
const getAlerts = async (req, res) => {
  try {
    const today = new Date();

    const next30Days = new Date();
    next30Days.setDate(today.getDate() + 30);

    // 1. EXPIRED BATCHES
    const expiredBatches = await Batch.find({
      expiryDate: { $lt: today },
      quantity: { $gt: 0 }
    })
      .populate("productId", "productName productCode")
      .sort({ expiryDate: 1 });

    // 2. EXPIRING SOON BATCHES
    const expiringSoonBatches = await Batch.find({
      expiryDate: {
        $gte: today,
        $lte: next30Days
      },
      quantity: { $gt: 0 },
      status: "active"
    })
      .populate("productId", "productName productCode")
      .sort({ expiryDate: 1 });

    // 3. LOW STOCK PRODUCTS
    const lowStockProducts = await Product.find({
      $expr: {
        $lte: ["$quantity", "$minStockLevel"]
      }
    }).sort({ quantity: 1 });

    res.status(200).json({
      success: true,
      summary: {
        expiredCount: expiredBatches.length,
        expiringSoonCount: expiringSoonBatches.length,
        lowStockCount: lowStockProducts.length
      },
      alerts: {
        expired: expiredBatches,
        expiringSoon: expiringSoonBatches,
        lowStock: lowStockProducts
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getAlerts };
