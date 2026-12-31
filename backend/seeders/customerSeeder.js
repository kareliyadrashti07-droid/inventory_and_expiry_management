const mongoose = require("mongoose");
const Customer = require("../models/Customer");
require("dotenv").config();

const seedCustomers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const customers = [
            {
                customerName: "Rahul Patel",
                phone: "9876543210",
                email: "rahul.customer@gmail.com",
                address: "Ahmedabad, Gujarat"
            },
            {
                customerName: "Priya Shah",
                phone: "9876543211",
                email: "priya.customer@gmail.com",
                address: "Surendranagar, Gujarat"
            },
            {
                customerName: "Amit Sharma",
                phone: "9876543212",
                email: "amit.customer@gmail.com",
                address: "Rajkot, Gujarat"
            },
            {
                customerName: "Neha Joshi",
                phone: "9876543213",
                email: "neha.customer@gmail.com",
                address: "Gandhinagar, Gujarat"
            },
            {
                customerName: "Karan Patel",
                phone: "9876543214",
                email: "karan.customer@gmail.com",
                address: "Vadodara, Gujarat"
            }
        ];

        for (const customer of customers) {

            await Customer.updateOne(
                { email: customer.email },
                { $setOnInsert: customer },
                { upsert: true }
            );

            console.log(`${customer.customerName} processed`);
        }

        console.log("5 Customers Seeded Successfully");

    } catch (error) {
        console.log("Customer Seeder Error:", error);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedCustomers();