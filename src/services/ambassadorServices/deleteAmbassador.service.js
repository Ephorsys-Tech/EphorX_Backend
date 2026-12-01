
import Ambassador from "../../model/ambassador.model.js";

const deleteAmbassador = async (id) => {
  return await Ambassador.findByIdAndDelete(id);
};

export default deleteAmbassador;
