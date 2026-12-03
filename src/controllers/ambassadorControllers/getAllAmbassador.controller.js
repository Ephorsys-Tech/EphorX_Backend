
import getAllAmbassadors from "../../services/ambassadorServices/getAllAmbassador.service.js";

const getAllAmbassadorsController = async (req, res, next) => {
  try {
    const Ambassadors = await getAllAmbassadors();

    return res.status(200).json({
      success: true,
      message: "Ambassadors fetched successfully",
      count: Ambassadors.length,
      data: Ambassadors,
    });
  } catch (error) {
    next(error);
  }
};

export default getAllAmbassadorsController;
