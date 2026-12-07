import slugify from "slugify";
import Course from "../model/course.model.js";

const generateUniqueSlug = async (title, excludeId = null) => {
  const baseSlug = slugify(title, {
    lower: true,
    strict: true,
    trim: true,
  });

  if (!baseSlug) {
    throw new Error("Course title cannot generate a valid slug");
  }

  let slug = baseSlug;
  let count = 1;

  while (
    await Course.findOne({
      slug,
      ...(excludeId && { _id: { $ne: excludeId } }),
    })
  ) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

export default generateUniqueSlug;