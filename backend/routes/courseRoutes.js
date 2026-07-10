const express = require("express");
const router = express.Router();
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  updateProgress,
  deleteCourse,
} = require("../controllers/courseController");

router.route("/").get(getCourses).post(createCourse);

router.route("/:id").get(getCourseById).put(updateCourse).delete(deleteCourse);

router.patch("/:id/progress", updateProgress);

module.exports = router;
