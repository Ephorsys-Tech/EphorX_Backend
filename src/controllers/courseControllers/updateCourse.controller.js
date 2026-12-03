
import updateCourseService from "../../services/courseService/updateCourse.service.js";

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, Originalprice,discountPrice,duration,type, categoryId,isActive } = req.body;

    const updateData = {};

    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (type !== undefined) updateData.type = type.trim();
    if (Originalprice !== undefined) updateData.Originalprice = Originalprice.trim();
    if (discountPrice !== undefined) updateData.discountPrice = discountPrice.trim();
    if (duration !== undefined) updateData.duration = duration.trim();
    if (categoryId !== undefined) updateData.categoryId = categoryId;
    if (isActive !== undefined) {
  updateData.isActive =
    isActive === true || isActive === "true";
}

    const image = req.files?.image?.[0];
    const syllabus = req.files?.syllabus?.[0];

    const updatedCourse = await updateCourseService(
      id,
      updateData,
      image,
      syllabus
    );

    console.log("UPDATED COURSE RESULT:", updatedCourse);

    if (!updatedCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course updated successfully.",
      course: updatedCourse,
    });
  }  catch (error) {
  console.error("Update course error:", error);

  if (res.headersSent) {
    console.error("Response was already sent before catch executed.");
    return;
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
}
};

export default updateCourse;
