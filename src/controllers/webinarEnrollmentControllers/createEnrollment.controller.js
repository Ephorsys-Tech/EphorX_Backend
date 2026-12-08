
import { createEnrollmentService } from "../../services/webinarEnrollServices/createEnrollment.service.js";
import Webinar from "../../model/webinar.model.js";
import sendEmail from "../../utils/sendEmail.js";
import webinarEnrollmentTemplate from "../../templates/webinarEnrollment.template.js";
import path from "path";

export const createEnrollmentController = async (req, res, next) => {
  try {
    console.log("WEBINAR ENROLLMENT CONTROLLER CALLED");

    const result = await createEnrollmentService(req.body);

    const { alreadyEnrolled, enrollment } = result;

    // Prevent duplicate registrations and duplicate emails
    if (alreadyEnrolled) {
      return res.status(200).json({
        success: true,
        alreadyEnrolled: true,
        message: "You are already registered for this webinar.",
        data: enrollment,
      });
    }

    // Find webinar details
    const webinar = await Webinar.findById(enrollment.webinarId);

    // Generate confirmation email
    const emailHtml = webinarEnrollmentTemplate({
      enrollment,
      webinar,
    });

    // Inline EphorX logo attachment
    const attachments = [
      {
        filename: "Logo.png",
        path: path.join(process.cwd(), "src", "assets", "Logo.png"),
        cid: "ephorx-logo",
        contentDisposition: "inline",
        contentType: "image/png",
      },
    ];

    console.log("ABOUT TO SEND WEBINAR EMAIL TO:", enrollment.email);

    // Send acknowledgement email
    // Email failure should not affect successful registration
    try {
      const emailResponse = await sendEmail({
        to: enrollment.email,
        subject: "Webinar Registration Confirmation - EphorX",
        html: emailHtml,
        attachments,
      });

      console.log(
        "Webinar confirmation email sent:",
        emailResponse.messageId
      );
    } catch (emailError) {
      console.error(
        "Webinar confirmation email failed:",
        emailError
      );
    }

    return res.status(201).json({
      success: true,
      alreadyEnrolled: false,
      message: "Webinar enrollment successful",
      data: enrollment,
    });

  } catch (error) {
    next(error);
  }
};
