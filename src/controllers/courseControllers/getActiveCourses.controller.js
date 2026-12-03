import getActiveCoursesService from "../../services/courseService/getActiveCourses.service.js";

const getActiveCourses = async (req, res) => {
  try {
    const courses = await getActiveCoursesService();

    return res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    console.error("Get active courses error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export default getActiveCourses;