
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const seedAdmin = async () => {
  try {
    // Check environment variables
    if (
      !process.env.MONGO_URI ||
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD
    ) {
      throw new Error("Required environment variables are missing.");
    }

    // Connect MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    // Check whether Admin already exists
    const existingAdmin = await User.findOne({
      email: process.env.ADMIN_EMAIL.toLowerCase()
    });

    if (existingAdmin) {
      console.log("Admin already exists!");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    // Create Admin
    await User.create({
      name: process.env.ADMIN_NAME || "Admin",
      email: process.env.ADMIN_EMAIL.toLowerCase(),
      phone: process.env.ADMIN_PHONE || "",
      password: hashedPassword,
      role: "admin",
      status: "active"
    });

    console.log("Admin Created Successfully!");
  } catch (error) {
    console.error("Admin Seeder Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedAdmin();
