
import mongoose from "mongoose";
import deleteAmbassador from "../../services/ambassadorServices/deleteAmbassador.service.js";

const deleteAmbassadorController = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Ambassador ID",
      });
    }

    const Ambassador = await deleteAmbassador(id);

    if (!Ambassador) {
      return res.status(404).json({
        success: false,
        message: "Ambassador not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ambassador deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export default deleteAmbassadorController;
