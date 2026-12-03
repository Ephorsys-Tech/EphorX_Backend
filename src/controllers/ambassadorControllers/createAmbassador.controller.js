import createAmbassador from "../../services/ambassadorServices/createAmbassador.service.js";

const createAmbassadorController = async (req, res, next) => {
  try {
    const ambassador = await createAmbassador(req.body);

    return res.status(201).json({
      success: true,
      message: "Ambassador submitted successfully",
      data: ambassador,
    });
  } catch (error) {
    next(error);
  }
};

export default createAmbassadorController;