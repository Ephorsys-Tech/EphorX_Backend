
import Ambassador from "../../model/ambassador.model.js";

const updateAmbassador = async (id, data) => {
  return await Ambassador.findByIdAndUpdate(
    id,
    { $set: data },
    {
      new: true,
      runValidators: true,
    }
  );
};

export default updateAmbassador;
