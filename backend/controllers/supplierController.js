
const Supplier = require("../models/Supplier");

// 1. Get all suppliers
const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: suppliers.length,
      suppliers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Get single supplier
const getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found."
      });
    }

    res.status(200).json({
      success: true,
      supplier
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. Add supplier
const addSupplier = async (req, res) => {
  try {
    const { supplierName, phone, email, address } = req.body;

    if (!supplierName || !phone) {
      return res.status(400).json({
        success: false,
        message: "Supplier name and phone are required."
      });
    }

    const supplier = await Supplier.create({
      supplierName: supplierName.trim(),
      phone,
      email: email ? email.toLowerCase().trim() : "",
      address
    });

    res.status(201).json({
      success: true,
      message: "Supplier added successfully!",
      supplier
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. Update supplier
const updateSupplier = async (req, res) => {
  try {
    const { supplierName, phone, email, address } = req.body;

    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found."
      });
    }

    if (supplierName !== undefined) {
      supplier.supplierName = supplierName.trim();
    }

    if (phone !== undefined) supplier.phone = phone;

    if (email !== undefined) {
      supplier.email = email.toLowerCase().trim();
    }

    if (address !== undefined) supplier.address = address;

    await supplier.save();

    res.status(200).json({
      success: true,
      message: "Supplier updated successfully!",
      supplier
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 5. Delete supplier
const deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found."
      });
    }

    await supplier.deleteOne();

    res.status(200).json({
      success: true,
      message: "Supplier deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getSuppliers,
  getSupplierById,
  addSupplier,
  updateSupplier,
  deleteSupplier
};
