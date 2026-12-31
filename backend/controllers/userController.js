
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// 1. Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Add new Staff
const addStaff = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      password: hashedPassword,
      role: "staff",
      status: "active"
    });

    res.status(201).json({
      success: true,
      message: "Staff created successfully!",
      staff: {
        _id: staff._id,
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        role: staff.role,
        status: staff.status
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. Update Staff
const updateStaff = async (req, res) => {
  try {
    const { name, email, phone, status } = req.body;

    const staff = await User.findOne({
      _id: req.params.id,
      role: "staff"
    });

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff not found."
      });
    }

    if (email) {
      const existingUser = await User.findOne({
        email: email.toLowerCase(),
        _id: { $ne: staff._id }
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Email already exists."
        });
      }
      staff.email = email.toLowerCase();
    }

    if (name !== undefined) staff.name = name;
    if (phone !== undefined) staff.phone = phone;
    if (status !== undefined) staff.status = status;

    await staff.save();

    res.status(200).json({
      success: true,
      message: "Staff updated successfully!",
      staff: {
        _id: staff._id,
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        role: staff.role,
        status: staff.status
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. Delete Staff
const deleteStaff = async (req, res) => {
  try {
    const staff = await User.findOneAndDelete({
      _id: req.params.id,
      role: "staff"
    });

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Staff deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getUsers,
  addStaff,
  updateStaff,
  deleteStaff
};
