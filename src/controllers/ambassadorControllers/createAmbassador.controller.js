
import createAmbassador from "../../services/ambassadorServices/createAmbassador.service.js";
import sendEmail from "../../utils/sendEmail.js";
import ambassadorTemplate from "../../templates/ambassador.template.js";

const createAmbassadorController = async (req, res, next) => {
  try {
    // Save application
    const ambassador = await createAmbassador(req.body);

    // Generate acknowledgement email
    const emailHtml = ambassadorTemplate({
      name: ambassador.name,
      collegeName: ambassador.collegeName,
      qualification: ambassador.qualification,
      email: ambassador.email,
      phone: ambassador.phone,
    });

    // Send acknowledgement email
    try {
      const emailResponse = await sendEmail({
        to: ambassador.email,
        subject: "EphorX College Ambassador Application Received",
        html: emailHtml,
      });

      console.log(
        "Ambassador confirmation email sent:",
        emailResponse.messageId
      );
    } catch (emailError) {
      console.error("Ambassador email failed:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Ambassador submitted successfully",
      data: ambassador,
    });

  } catch (error) {
    // Handle duplicate email
    if (error.code === 11000 && error.keyPattern?.email) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted an application using this email address.",
      });
    }

    next(error);
  }
};

export default createAmbassadorController;
