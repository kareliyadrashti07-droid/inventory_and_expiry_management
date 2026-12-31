const mongoose = require("mongoose");
const Supplier = require("../models/Supplier");
require("dotenv").config();

const seedSuppliers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const suppliers = [
            {
                supplierName: "Amul Dairy Supplier",
                phone: "9876543210",
                email: "amul@gmail.com",
                address: "Ahmedabad, Gujarat"
            },
            {
                supplierName: "Mother Dairy Supplier",
                phone: "9876543211",
                email: "motherdairy@gmail.com",
                address: "Gandhinagar, Gujarat"
            },
            {
                supplierName: "Shree Krishna Dairy",
                phone: "9876543212",
                email: "shreekrishna@gmail.com",
                address: "Rajkot, Gujarat"
            },
            {
                supplierName: "Fresh Milk Suppliers",
                phone: "9876543213",
                email: "freshmilk@gmail.com",
                address: "Surendranagar, Gujarat"
            },
            {
                supplierName: "Gokul Dairy Supplier",
                phone: "9876543214",
                email: "gokul@gmail.com",
                address: "Vadodara, Gujarat"
            }
        ];

        for (const supplier of suppliers) {

            await Supplier.updateOne(
                { email: supplier.email },
                { $setOnInsert: supplier },
                { upsert: true }
            );

            console.log(`${supplier.supplierName} processed`);
        }

        console.log("5 Suppliers Seeded Successfully");

    } catch (error) {
        console.log("Supplier Seeder Error:", error);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedSuppliers();