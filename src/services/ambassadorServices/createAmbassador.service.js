
import Ambassador from "../../model/ambassador.model.js";

const createAmbassador = async (data) => {
  const ambassador = await Ambassador.create(data);
  return ambassador;
};

export default createAmbassador;
