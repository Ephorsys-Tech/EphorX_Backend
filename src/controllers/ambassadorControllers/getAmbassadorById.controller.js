
import mongoose from "mongoose";
import getAmbassadorById from "../../services/ambassadorServices/getAmbassadorById.service.js";

const getAmbassadorByIdController = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Ambassador ID",
      });
    }

    const Ambassador = await getAmbassadorById(id);

    if (!Ambassador) {
      return res.status(404).json({
        success: false,
        message: "Ambassador not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ambassador fetched successfully",
      data: Ambassador,
    });
  } catch (error) {
    next(error);
  }
};

export default getAmbassadorByIdController;
