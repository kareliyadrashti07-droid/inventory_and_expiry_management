const mongoose = require("mongoose");
const Sale = require("../models/Sale");
const User = require("../models/User");
const Customer = require("../models/Customer");
const Product = require("../models/Product");

require("dotenv").config();

const seedSales = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        // Get customers
        const customers = await Customer.find();

        // Get products
        const products = await Product.find();

        // Get Admin and Staff
        const users = await User.find({
            role: { $in: ["admin", "staff"] },
            status: "active"
        });

        if (customers.length < 5 || products.length < 5) {
            throw new Error("Please seed customers and products first.");
        }

        if (users.length === 0) {
            throw new Error("Please seed Admin and Staff first.");
        }

        const salesData = [
            {
                invoiceNumber: "INV001",
                customerIndex: 0,
                productIndexes: [0, 1],
                quantities: [2, 3],
                paymentMethod: "cash",
                userIndex: 0
            },
            {
                invoiceNumber: "INV002",
                customerIndex: 1,
                productIndexes: [1],
                quantities: [4],
                paymentMethod: "upi",
                userIndex: 1
            },
            {
                invoiceNumber: "INV003",
                customerIndex: 2,
                productIndexes: [2, 3],
                quantities: [2, 2],
                paymentMethod: "card",
                userIndex: 2
            },
            {
                invoiceNumber: "INV004",
                customerIndex: 3,
                productIndexes: [3],
                quantities: [5],
                paymentMethod: "cash",
                userIndex: 3
            },
            {
                invoiceNumber: "INV005",
                customerIndex: 4,
                productIndexes: [4, 0],
                quantities: [3, 2],
                paymentMethod: "upi",
                userIndex: 4
            }
        ];

        for (const sale of salesData) {

            const existingSale = await Sale.findOne({
                invoiceNumber: sale.invoiceNumber
            });

            if (existingSale) {
                console.log(`${sale.invoiceNumber} already exists`);
                continue;
            }

            const saleProducts = sale.productIndexes.map(
                (productIndex, index) => {

                    const product = products[productIndex];
                    const quantity = sale.quantities[index];
                    const price = product.sellingprice;

                    return {
                        productId: product._id,
                        quantity,
                        price,
                        total: quantity * price
                    };
                }
            );

            const grandTotal = saleProducts.reduce(
                (sum, item) => sum + item.total,
                0
            );

            await Sale.create({
                invoiceNumber: sale.invoiceNumber,
                customerId: customers[sale.customerIndex]._id,
                products: saleProducts,
                grandTotal,
                paymentMethod: sale.paymentMethod,
                soldBy: users[sale.userIndex % users.length]._id,
                saleDate: new Date()
            });

            console.log(`${sale.invoiceNumber} created successfully`);
        }

        console.log("5 Sales Seeded Successfully");

    } catch (error) {
        console.log("Sales Seeder Error:", error);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedSales();