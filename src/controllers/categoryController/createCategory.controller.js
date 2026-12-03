import createCategoryService from "../../services/categoryService/createCategory.service.js";
import cloudinary from "../../config/cloudinary.js";

const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    const image = req.uploadedCategoryImage?.secure_url || "";
    const imagePublicId =
      req.uploadedCategoryImage?.public_id || "";

    if (req.file) {
      const uploaded = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "categories" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );

        stream.end(req.file.buffer);
      });
    }

    const category = await createCategoryService({
      name: name.trim(),
      description: description?.trim() || "",
      image,
      imagePublicId,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully.",
      category,
    });
  } catch (error) {
    console.error("Create category error:", error);

    return res.status(error.code === 11000 ? 409 : 500).json({
      success: false,
      message: error.code === 11000
        ? "Category already exists."
        : "Internal server error.",
    });
  }
};

export default createCategory;