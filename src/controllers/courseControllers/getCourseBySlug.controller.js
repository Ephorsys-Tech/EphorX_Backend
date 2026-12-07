import getCourseBySlugService from
  "../../services/courseService/getCourseBySlug.service.js";

const getCourseBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const course = await getCourseBySlugService(slug);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      });
    }

    return res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    console.error("Get course by slug error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export default getCourseBySlug;