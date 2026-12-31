
const Customer = require("../models/Customer");

// 1. Get all customers
const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      customers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Get single customer
const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found."
      });
    }

    res.status(200).json({
      success: true,
      customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. Add customer
const addCustomer = async (req, res) => {
  try {
    const { customerName, phone, email, address } = req.body;

    if (!customerName || !phone) {
      return res.status(400).json({
        success: false,
        message: "Customer name and phone are required."
      });
    }

    const customer = await Customer.create({
      customerName: customerName.trim(),
      phone,
      email: email ? email.toLowerCase().trim() : "",
      address
    });

    res.status(201).json({
      success: true,
      message: "Customer added successfully!",
      customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. Update customer
const updateCustomer = async (req, res) => {
  try {
    const { customerName, phone, email, address } = req.body;

    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found."
      });
    }

    if (customerName !== undefined) {
      customer.customerName = customerName.trim();
    }

    if (phone !== undefined) customer.phone = phone;

    if (email !== undefined) {
      customer.email = email.toLowerCase().trim();
    }

    if (address !== undefined) customer.address = address;

    await customer.save();

    res.status(200).json({
      success: true,
      message: "Customer updated successfully!",
      customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 5. Delete customer
const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found."
      });
    }

    await customer.deleteOne();

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getCustomers,
  getCustomerById,
  addCustomer,
  updateCustomer,
  deleteCustomer
};
