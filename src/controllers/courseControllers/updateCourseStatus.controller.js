import updateCourseStatusService from "../../services/courseService/updateCourseStatus.service.js";

const updateCourseStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be a boolean.",
      });
    }

    const course = await updateCourseStatusService(id, isActive);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Course ${isActive ? "activated" : "deactivated"} successfully.`,
      course,
    });
  } catch (error) {
    console.error("Update course status error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export default updateCourseStatus;