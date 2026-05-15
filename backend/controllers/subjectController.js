// controllers/subjectController.js
// Contains the business logic for each Subject API endpoint

const Subject = require("../models/Subject");

// ── GET /api/subjects ─────────────────────────────────────
// Returns all subjects sorted by name
const getAllSubjects = async (req, res, next) => {
  try {
    const subjects = await Subject.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      count: subjects.length,
      data: subjects,
    });
  } catch (err) {
    next(err); // Pass error to the error handler middleware
  }
};

// ── GET /api/subjects/:id ─────────────────────────────────
// Returns a single subject by its MongoDB ID
const getSubjectById = async (req, res, next) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    res.status(200).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/subjects ────────────────────────────────────
// Creates a new subject
const createSubject = async (req, res, next) => {
  try {
    const subject = await Subject.create(req.body);
    res.status(201).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/subjects/:id ─────────────────────────────────
// Updates an existing subject
const updateSubject = async (req, res, next) => {
  try {
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Return the updated document
        runValidators: true, // Re-run schema validation on update
      }
    );

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    res.status(200).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/subjects/:id ──────────────────────────────
// Deletes a subject by ID
const deleteSubject = async (req, res, next) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    res.status(200).json({ success: true, message: "Subject deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllSubjects,
  getSubjectById,
  createSubject,
  updateSubject,
  deleteSubject,
};
