
import { createEnrollmentService } from "../../services/courseEnrollServices/createEnrollment.service.js";
import Course from "../../model/course.model.js";
import sendEmail from "../../utils/sendEmail.js";
import courseEnrollmentTemplate from "../../templates/courseEnrollment.template.js";
import path from "path";

export const createEnrollmentController = async (req, res, next) => {
  try {
    const course = await Course.findById(req.body.courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    console.log("EMAIL RECEIVED FROM FRONTEND:", req.body.email);

    const result = await createEnrollmentService(req.body);
    const { alreadyEnrolled, enrollment } = result;

    if (alreadyEnrolled) {
      return res.status(200).json({
        success: false,
        alreadyEnrolled: true,
        message: "You are already enrolled in this course",
        data: enrollment,
      });
    }

    // Generate enrollment confirmation email
    const emailHtml = courseEnrollmentTemplate({
      fullName: enrollment.fullName,
      email: enrollment.email,
      phoneNumber: enrollment.phoneNumber,
      whatsappNumber: enrollment.whatsappNumber,
      profession: enrollment.profession,
      courseName: course.title,
      syllabusUrl: course.syllabusUrl,
    });

    // Single inline logo attachment
    const attachments = [
      {
        filename: "Logo.png",
        path: path.join(
          process.cwd(),
          "src",
          "assets",
          "Logo.png"
        ),
        cid: "ephorx-logo",
        contentDisposition: "inline",
        contentType: "image/png",
      },
    ];

    // Send confirmation email
    try {
      await sendEmail({
        to: enrollment.email,
        subject: "Course Enrollment Confirmation - EphorX",
        html: emailHtml,
        attachments,
      });

      console.log("ENROLLMENT EMAIL SENT:", enrollment.email);

    } catch (emailError) {
      console.error("EMAIL FAILED:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Course enrollment successful",
      data: enrollment,
    });

  } catch (error) {
    console.error("ENROLLMENT ERROR:", error);
    next(error);
  }
};
