
import Ambassador from "../../model/ambassador.model.js";

const getAmbassadorById = async (id) => {
  return await Ambassador.findById(id);
};

export default getAmbassadorById;
