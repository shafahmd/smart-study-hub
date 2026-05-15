// routes/notes.js
// Connects URL endpoints to controller functions for Notes

const express = require("express");
const router  = express.Router();

const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

// /api/notes
router.route("/")
  .get(getAllNotes)   // GET  /api/notes
  .post(createNote); // POST /api/notes

// /api/notes/:id
router.route("/:id")
  .get(getNoteById)    // GET    /api/notes/:id
  .put(updateNote)     // PUT    /api/notes/:id
  .delete(deleteNote); // DELETE /api/notes/:id

module.exports = router;
