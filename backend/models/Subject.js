// models/Subject.js
// Defines the shape of a Subject document in MongoDB

const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Subject name is required"],
      trim: true,
    },
    code: {
      type: String,
      required: [true, "Subject code is required"],
      uppercase: true,   // e.g. "IT2234"
      trim: true,
      unique: true,
    },
    lecturer: {
      type: String,
      trim: true,
      default: "TBA",
    },
    credits: {
      type: Number,
      min: [1, "Credits must be at least 1"],
      max: [6, "Credits cannot exceed 6"],
      default: 3,
    },
    semester: {
      type: String,
      enum: ["Semester 1", "Semester 2", "Semester 3", "Semester 4",
             "Semester 5", "Semester 6", "Semester 7", "Semester 8"],
      required: [true, "Semester is required"],
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model("Subject", subjectSchema);
