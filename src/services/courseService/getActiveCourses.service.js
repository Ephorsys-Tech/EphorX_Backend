import Course from "../../model/course.model.js";

const getActiveCoursesService = async () => {
  const courses = await Course.find({
    isActive: true,
  })
    .sort({ createdAt: -1 })
    .lean();

  return courses;
};

export default getActiveCoursesService;