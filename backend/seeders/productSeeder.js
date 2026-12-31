const mongoose = require("mongoose");
const Product = require("../models/Product");
const Category = require("../models/Category");
require("dotenv").config();

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const categories = await Category.find();

        const getCategoryId = (name) => {
            const category = categories.find(
                (cat) => cat.categoryName === name
            );

            if (!category) {
                throw new Error(`Category not found: ${name}`);
            }

            return category._id;
        };

        const products = [
            {
                productName: "Amul Gold Milk",
                productCode: "MILK001",
                categoryId: getCategoryId("Full Cream Milk"),
                purchaseprice: 32,
                sellingprice: 34,
                quantity: 50,
                minStockLevel: 10,
                manufacturingDate: "2026-12-28",
                expiryDate: "2027-01-02",
                status: "active"
            },
            {
                productName: "Amul Taaza Milk",
                productCode: "MILK002",
                categoryId: getCategoryId("Toned Milk"),
                purchaseprice: 27,
                sellingprice: 29,
                quantity: 40,
                minStockLevel: 10,
                manufacturingDate: "2026-12-28",
                expiryDate: "2027-01-02",
                status: "active"
            },
            {
                productName: "Mother Dairy Double Toned Milk",
                productCode: "MILK003",
                categoryId: getCategoryId("Double Toned Milk"),
                purchaseprice: 28,
                sellingprice: 30,
                quantity: 35,
                minStockLevel: 10,
                manufacturingDate: "2026-12-28",
                expiryDate: "2027-01-02",
                status: "active"
            },
            {
                productName: "Amul Slim n Trim Milk",
                productCode: "MILK004",
                categoryId: getCategoryId("Skimmed Milk"),
                purchaseprice: 25,
                sellingprice: 27,
                quantity: 30,
                minStockLevel: 8,
                manufacturingDate: "2026-12-28",
                expiryDate: "2027-01-02",
                status: "active"
            },
            {
                productName: "Amul Kool Flavoured Milk",
                productCode: "MILK005",
                categoryId: getCategoryId("Flavoured Milk"),
                purchaseprice: 30,
                sellingprice: 35,
                quantity: 45,
                minStockLevel: 10,
                manufacturingDate: "2026-12-28",
                expiryDate: "2027-01-02",
                status: "active"
            }
        ];

        for (const product of products) {
            await Product.updateOne(
                { productCode: product.productCode },
                { $setOnInsert: product },
                { upsert: true }
            );
        }

        console.log("5 Milk Products Seeded Successfully");

        await mongoose.disconnect();

    } catch (error) {
        console.log("Seeder Error:", error);
        await mongoose.disconnect();
        process.exitCode = 1;
    }
};

seedProducts();