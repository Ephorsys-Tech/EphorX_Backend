import Course from "../../model/course.model.js";

const updateCourseStatusService = async (id, isActive) => {
  const updatedCourse = await Course.findByIdAndUpdate(
    id,
    {
      $set: { isActive },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  return updatedCourse;
};

export default updateCourseStatusService;