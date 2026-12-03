import updateCategoryService from "../../services/categoryService/updateCategory.service.js";
import cloudinary from "../../config/cloudinary.js";

const updateCategory = async (req, res) => {
  const uploaded = req.uploadedCategoryImage;

  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const updateData = {};

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category name cannot be empty.",
        });
      }

      updateData.name = name.trim();
    }

    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Description must be a string.",
        });
      }

      updateData.description = description.trim();
    }

    if (uploaded) {
      updateData.image = uploaded.secure_url;
      updateData.imagePublicId = uploaded.public_id;
    }

    console.log("CATEGORY IMAGE DEBUG:", {
      file: req.file?.originalname,
      uploaded: uploaded?.secure_url,
      image: updateData.image,
    });

    const category = await updateCategoryService(id, updateData);

    if (!category) {
      if (uploaded) {
        await cloudinary.uploader.destroy(uploaded.public_id);
      }

      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      category,
    });
  } catch (error) {
    if (uploaded) {
      try {
        await cloudinary.uploader.destroy(uploaded.public_id);
      } catch (cleanupError) {
        console.error("Image cleanup error:", cleanupError);
      }
    }

    console.error("Update category error:", error);

    return res.status(error.code === 11000 ? 409 : 500).json({
      success: false,
      message: error.code === 11000
        ? "Category name already exists."
        : "Internal server error.",
    });
  }
};

export default updateCategory;