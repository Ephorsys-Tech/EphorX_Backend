import Course from "../../model/course.model.js";

const getCourseBySlugService = async (slug) => {
  const course = await Course.findOne({ slug })
    .populate("categoryId", "name")
    .lean();

  return course;
};

export default getCourseBySlugService;