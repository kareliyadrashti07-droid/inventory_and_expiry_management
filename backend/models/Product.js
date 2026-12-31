const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },

    productCode: {
        type: String,
        required: true,
        unique: true
    },

    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    purchaseprice: {
        type: Number,
        required: true
    },

    sellingprice: {
        type: Number,
        required: true
    },

    quantity: {
        type: Number,
        required: true
    },

    minStockLevel: {
        type: Number,
        required: true
    },

    manufacturingDate: {
        type: Date,
        required: true
    },

    expiryDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Product", productSchema);