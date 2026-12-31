
const Category = require("../models/Category");

// 1. Get all categories
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Add category
const addCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;

    if (!categoryName) {
      return res.status(400).json({
        success: false,
        message: "Category name is required."
      });
    }

    const existingCategory = await Category.findOne({
      categoryName: categoryName.trim()
    });

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists."
      });
    }

    const category = await Category.create({
      categoryName: categoryName.trim(),
      description
    });

    res.status(201).json({
      success: true,
      message: "Category added successfully!",
      category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. Update category
const updateCategory = async (req, res) => {
  try {
    const { categoryName, description, status } = req.body;

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found."
      });
    }

    if (categoryName) {
      const existingCategory = await Category.findOne({
        categoryName: categoryName.trim(),
        _id: { $ne: category._id }
      });

      if (existingCategory) {
        return res.status(400).json({
          success: false,
          message: "Category name already exists."
        });
      }

      category.categoryName = categoryName.trim();
    }

    if (description !== undefined) {
      category.description = description;
    }

    if (status !== undefined) {
      category.status = status;
    }

    await category.save();

    res.status(200).json({
      success: true,
      message: "Category updated successfully!",
      category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. Delete category
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found."
      });
    }

    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: "Category deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory
};
