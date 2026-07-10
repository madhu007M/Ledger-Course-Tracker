const Course = require("../models/Course");

// GET /api/courses  — supports optional ?status=in_progress|completed|not_started
async function getCourses(req, res) {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    const { status } = req.query;

    const filtered = status
      ? courses.filter((c) => c.toJSON().status === status)
      : courses;

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch courses", error: err.message });
  }
}

// GET /api/courses/:id
async function getCourseById(req, res) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch course", error: err.message });
  }
}

// POST /api/courses
async function createCourse(req, res) {
  try {
    const { title, instructor, category, totalLessons, completedLessons, notes } = req.body;

    if (!title || !totalLessons) {
      return res.status(400).json({ message: "title and totalLessons are required" });
    }

    const course = await Course.create({
      title,
      instructor,
      category,
      totalLessons,
      completedLessons,
      notes,
    });

    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: "Failed to create course", error: err.message });
  }
}

// PUT /api/courses/:id  — full update
async function updateCourse(req, res) {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(400).json({ message: "Failed to update course", error: err.message });
  }
}

// PATCH /api/courses/:id/progress  — increment/decrement completed lessons
async function updateProgress(req, res) {
  try {
    const { delta } = req.body; // e.g. { "delta": 1 } or { "delta": -1 }
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const next = course.completedLessons + Number(delta || 0);
    course.completedLessons = Math.max(0, Math.min(course.totalLessons, next));
    await course.save();

    res.json(course);
  } catch (err) {
    res.status(400).json({ message: "Failed to update progress", error: err.message });
  }
}

// DELETE /api/courses/:id
async function deleteCourse(req, res) {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete course", error: err.message });
  }
}

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  updateProgress,
  deleteCourse,
};
