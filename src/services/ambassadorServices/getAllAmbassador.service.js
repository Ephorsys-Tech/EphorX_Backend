
import Ambassador from "../../model/ambassador.model.js";

const getAllAmbassadors = async () => {
  return await Ambassador.find().sort({ createdAt: -1 });
};

export default getAllAmbassadors;
