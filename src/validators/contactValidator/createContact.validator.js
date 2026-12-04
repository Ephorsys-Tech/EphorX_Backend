
const validateContact = (req, res, next) => {
  const { name, email, phone, course, whatsApp, message } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof course !== "string" ||
    !course.trim() ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, email, course and message are required.",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9]{10}$/;

  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  // Validate phone number if provided
  if (
    phone !== undefined &&
    (typeof phone !== "string" || !phonePattern.test(phone))
  ) {
    return res.status(400).json({
      success: false,
      message: "Phone number must contain exactly 10 digits.",
    });
  }

  // Validate WhatsApp number if provided
  if (
    whatsApp !== undefined &&
    (typeof whatsApp !== "string" || !phonePattern.test(whatsApp))
  ) {
    return res.status(400).json({
      success: false,
      message: "WhatsApp number must contain exactly 10 digits.",
    });
  }

  if (
    name.trim().length > 100 ||
    email.trim().length > 254 ||
    message.trim().length > 5000
  ) {
    return res.status(400).json({
      success: false,
      message: "One or more fields exceed the allowed length.",
    });
  }

  next();
};

export default validateContact;
