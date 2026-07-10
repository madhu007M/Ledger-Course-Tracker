const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true,
    },
    instructor: {
      type: String,
      trim: true,
      default: "Self-paced",
    },
    category: {
      type: String,
      trim: true,
      default: "General",
    },
    totalLessons: {
      type: Number,
      required: true,
      min: [1, "A course needs at least 1 lesson"],
    },
    completedLessons: {
      type: Number,
      default: 0,
      min: 0,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

// Guard against completedLessons exceeding totalLessons at the schema level
courseSchema.pre("save", function (next) {
  if (this.completedLessons > this.totalLessons) {
    this.completedLessons = this.totalLessons;
  }
  next();
});

// Virtuals are derived, not stored — status and progress always stay in sync
courseSchema.virtual("progressPercent").get(function () {
  if (!this.totalLessons) return 0;
  return Math.round((this.completedLessons / this.totalLessons) * 100);
});

courseSchema.virtual("status").get(function () {
  if (this.completedLessons === 0) return "not_started";
  if (this.completedLessons >= this.totalLessons) return "completed";
  return "in_progress";
});

courseSchema.set("toJSON", { virtuals: true });
courseSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Course", courseSchema);
