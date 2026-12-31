const mongoose = require("mongoose");

const PurchaseOrder = require("../models/PurchaseOrder");
const Supplier = require("../models/Supplier");
const Product = require("../models/Product");
const User = require("../models/User");

require("dotenv").config();

const seedPurchaseOrders = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        // Fetch suppliers
        const suppliers = await Supplier.find();

        // Fetch products
        const products = await Product.find();

        // Fetch Admin and Staff
        const users = await User.find({
            role: { $in: ["admin", "staff"] },
            status: "active"
        });

        if (suppliers.length < 5) {
            throw new Error("Please seed 5 suppliers first.");
        }

        if (products.length < 5) {
            throw new Error("Please seed 5 products first.");
        }

        if (users.length === 0) {
            throw new Error("Please seed Admin and Staff first.");
        }

        const purchaseOrders = [
            {
                supplierIndex: 0,
                productIndexes: [0, 1],
                quantities: [20, 15],
                orderStatus: "received",
                userIndex: 0
            },
            {
                supplierIndex: 1,
                productIndexes: [1, 2],
                quantities: [25, 10],
                orderStatus: "pending",
                userIndex: 1
            },
            {
                supplierIndex: 2,
                productIndexes: [2, 3],
                quantities: [15, 20],
                orderStatus: "received",
                userIndex: 2
            },
            {
                supplierIndex: 3,
                productIndexes: [3, 4],
                quantities: [30, 15],
                orderStatus: "pending",
                userIndex: 3
            },
            {
                supplierIndex: 4,
                productIndexes: [4, 0],
                quantities: [20, 25],
                orderStatus: "cancelled",
                userIndex: 4
            }
        ];

        for (const order of purchaseOrders) {

            const existingOrder = await PurchaseOrder.findOne({
                supplierId: suppliers[order.supplierIndex]._id,
                createdBy: users[order.userIndex % users.length]._id,
                orderStatus: order.orderStatus
            });

            if (existingOrder) {
                console.log("Purchase order already exists");
                continue;
            }

            const items = order.productIndexes.map(
                (productIndex, index) => {

                    const product = products[productIndex];

                    return {
                        productId: product._id,
                        quantity: order.quantities[index],
                        price: product.purchaseprice
                    };
                }
            );

            const totalAmount = items.reduce(
                (sum, item) =>
                    sum + item.quantity * item.price,
                0
            );

            await PurchaseOrder.create({
                supplierId: suppliers[order.supplierIndex]._id,
                items,
                totalAmount,
                orderStatus: order.orderStatus,
                orderDate: new Date(),
                createdBy: users[order.userIndex % users.length]._id
            });

            console.log("Purchase order created successfully");
        }

        console.log("5 Purchase Orders Seeded Successfully");

    } catch (error) {
        console.log("Purchase Order Seeder Error:", error);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedPurchaseOrders();