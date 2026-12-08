
import CourseEnrollment from "../../model/courseEnrollment.model.js";

export const createEnrollmentService = async (enrollmentData) => {
  const { courseId } = enrollmentData;
  const email = enrollmentData.email.trim().toLowerCase();

  // Check existing enrollment
  const existingEnrollment = await CourseEnrollment.findOne({
    courseId,
    email,
  });

  if (existingEnrollment) {
    console.log("Existing enrollment found:", existingEnrollment._id);

    return {
      alreadyEnrolled: true,
      enrollment: existingEnrollment,
    };
  }

  try {
    const enrollment = await CourseEnrollment.create({
      ...enrollmentData,
      email,
    });

    return {
      alreadyEnrolled: false,
      enrollment,
    };
  } catch (error) {
    if (error.code === 11000) {
      const existing = await CourseEnrollment.findOne({
        courseId,
        email,
      });

      if (existing) {
        return {
          alreadyEnrolled: true,
          enrollment: existing,
        };
      }
    }

    throw error;
  }
};
