
import { createEnrollmentService } from "../../services/courseEnrollServices/createEnrollment.service.js";
import Course from "../../model/course.model.js";
import sendEmail from "../../utils/sendEmail.js";
import courseEnrollmentTemplate from "../../templates/courseEnrollment.template.js";

export const createEnrollmentController = async (req, res, next) => {
  const requestId = `${Date.now()}-${Math.random()}`;

  try {
    const course = await Course.findById(req.body.courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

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

    const emailHtml = courseEnrollmentTemplate({
      fullName: enrollment.fullName,
      courseName: course.title,
      syllabusUrl: course.syllabusUrl,
    });

    const attachments = course.syllabusUrl
      ? [{
        filename: `${course.title}-Syllabus.pdf`,
        path: course.syllabusUrl,
        contentType: "application/pdf",
      }]
      : [];

    try {
      const emailResponse = await sendEmail({
        to: enrollment.email,
        subject: "Course Enrollment Confirmation - EphorX",
        html: emailHtml,
        attachments,
      });


    } catch (emailError) {
      console.error("EMAIL FAILED:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Course enrollment successful",
      data: enrollment,
    });

  } catch (error) {
    next(error);
  }
};
