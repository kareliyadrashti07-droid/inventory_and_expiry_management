const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
require("dotenv").config();

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const users = [
            {
                name: "Admin",
                email: "admin@gmail.com",
                phone: "9876543210",
                password: "Admin@123",
                role: "admin",
                status: "active"
            },
            {
                name: "Staff",
                email: "staff@gmail.com",
                phone: "9876543211",
                password: "Staff@123",
                role: "staff",
                status: "active"
            }
        ];

        for (const user of users) {

            const existingUser = await User.findOne({
                email: user.email
            });

            if (!existingUser) {

                user.password = await bcrypt.hash(
                    user.password,
                    10
                );

                await User.create(user);

                console.log(`${user.role} created successfully`);
            } else {
                console.log(`${user.role} already exists`);
            }
        }

        console.log("User Seeder Completed");

        await mongoose.disconnect();

    } catch (error) {
        console.log(error);
        await mongoose.disconnect();
        process.exitCode = 1;
    }
};

seedUsers();