// controllers/noteController.js
// Contains business logic for Study Note API endpoints

const Note = require("../models/Note");

// ── GET /api/notes ────────────────────────────────────────
// Returns all notes, newest first
const getAllNotes = async (req, res, next) => {
  try {
    const notes = await Note.find()
      .populate("subject", "name code")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes,
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/notes/:id ────────────────────────────────────
const getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id).populate("subject", "name code");

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }

    res.status(200).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/notes ───────────────────────────────────────
const createNote = async (req, res, next) => {
  try {
    const note = await Note.create(req.body);
    await note.populate("subject", "name code");
    res.status(201).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/notes/:id ────────────────────────────────────
const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("subject", "name code");

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }

    res.status(200).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/notes/:id ─────────────────────────────────
const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }

    res.status(200).json({ success: true, message: "Note deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
