const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({

    invoiceNumber: {
        type: String,
        required: true,
        unique: true
    },

    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },

    products: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },

            quantity: {
                type: Number,
                required: true
            },

            price: {
                type: Number,
                required: true
            },

            total: {
                type: Number,
                required: true
            }
        }
    ],

    grandTotal: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        enum: ["cash", "upi", "card"],
        required: true
    },

    soldBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    saleDate: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Sale", saleSchema);