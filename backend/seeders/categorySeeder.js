const mongoose = require("mongoose");
const Category = require("../models/Category");
require("dotenv").config();

const seedCategories = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const categories = [
            {
                categoryName: "Full Cream Milk",
                description: "Milk containing a higher percentage of milk fat.",
                status: "active"
            },
            {
                categoryName: "Toned Milk",
                description: "Milk with standardized fat content.",
                status: "active"
            },
            {
                categoryName: "Double Toned Milk",
                description: "Milk with reduced fat content.",
                status: "active"
            },
            {
                categoryName: "Skimmed Milk",
                description: "Milk with very low fat content.",
                status: "active"
            },
            {
                categoryName: "Flavoured Milk",
                description: "Milk available in different flavours.",
                status: "active"
            }
        ];

        for (const category of categories) {
            await Category.updateOne(
                { categoryName: category.categoryName },
                { $setOnInsert: category },
                { upsert: true }
            );
        }

        console.log("5 Categories Seeded Successfully");

        await mongoose.disconnect();

    } catch (error) {
        console.log(error);
        await mongoose.disconnect();
        process.exitCode = 1;
    }
};

seedCategories();