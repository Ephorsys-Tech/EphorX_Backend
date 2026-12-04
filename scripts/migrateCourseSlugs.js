
import mongoose from "mongoose";
import slugify from "slugify";
import Course from "../src/model/course.model.js";
import dotenv from "dotenv";

dotenv.config();

const generateUniqueSlug = async (title, courseId) => {
  const baseSlug = slugify(title, {
    lower: true,
    strict: true,
    trim: true,
  });

  let slug = baseSlug || `course-${courseId}`;
  let counter = 1;

  while (
    await Course.exists({
      slug,
      _id: { $ne: courseId },
    })
  ) {
    slug = `${baseSlug || "course"}-${counter}`;
    counter++;
  }

  return slug;
};

const migrateCourseSlugs = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("Database:", mongoose.connection.name);
console.log("Collection:", Course.collection.name);

const total = await Course.countDocuments();

console.log("Total courses:", total);

const allCourses = await Course.find({})
  .select("title slug")
  .lean();

console.log("All courses:", allCourses);

    console.log("Connected to MongoDB");

    const courses = await Course.find({
  $or: [
    { slug: { $exists: false } },
    { slug: null },
    { slug: "" },
    { slug: { $regex: /^\s*$/ } },
  ],
});

    console.log(`Found ${courses.length} courses without slugs`);

    for (const course of courses) {
      course.slug = await generateUniqueSlug(
        course.title,
        course._id
      );

      await course.save();

      console.log(
        `Updated: ${course.title} -> ${course.slug}`
      );
    }

    console.log("Course slug migration completed!");
  } catch (error) {
    console.error("Migration failed:", error);
  } finally {
    await mongoose.disconnect();
  }
};

migrateCourseSlugs();
