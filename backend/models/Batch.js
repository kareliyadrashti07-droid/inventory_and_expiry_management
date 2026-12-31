
const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        batchNumber: {
            type: String,
            required: true,
            trim: true
        },

        manufacturingDate: {
            type: Date
        },

        expiryDate: {
            type: Date,
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 0
        },

        purchasePrice: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: ["active", "expired", "depleted"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

const Batch = mongoose.model("Batch", batchSchema);

module.exports = Batch;
