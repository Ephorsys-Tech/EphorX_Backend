
const validate = (schema) => {
  return (req, res, next) => {
    console.log("REQUEST METHOD:", req.method);
    console.log("REQUEST BODY:", req.body);
    console.log("SCHEMA:", schema.describe());

    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: false,
      allowUnknown: false,
    });

    if (error) {
      console.log("VALIDATION ERROR:", error.details);

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    req.body = value;
    next();
  };
};

export default validate;
