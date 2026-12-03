import mongoose from "mongoose";
import Category from "../../model/category.model.js";

const updateCategoryValidator = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body || {};

    // Validate category ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID.",
      });
    }

    // Check category exists
    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    // Allow name, description, or image updates
    if (
      name === undefined &&
      description === undefined &&
      !req.file
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a name, description, or image to update.",
      });
    }

    // Validate name
    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category name must be a non-empty string.",
        });
      }

      const existingCategory = await Category.findOne({
        name: name.trim(),
        _id: { $ne: id },
      });

      if (existingCategory) {
        return res.status(409).json({
          success: false,
          message: "Category name already exists.",
        });
      }
    }

    // Validate description
    if (
      description !== undefined &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be a string.",
      });
    }

    next();
  } catch (error) {
    console.error("Update category validation error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export default updateCategoryValidator;