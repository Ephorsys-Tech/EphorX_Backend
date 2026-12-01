
import mongoose from "mongoose";
import updateAmbassador from "../../services/ambassadorServices/updateAmbassador.service.js";

const updateAmbassadorController = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Ambassador ID",
      });
    }

    // Update ambassador
    const ambassador = await updateAmbassador(id, req.body);

    if (!ambassador) {
      return res.status(404).json({
        success: false,
        message: "Ambassador not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ambassador updated successfully",
      data: ambassador,
    });
  } catch (error) {
    next(error);
  }
};

export default updateAmbassadorController;
