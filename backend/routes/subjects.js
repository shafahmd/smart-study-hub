// routes/subjects.js
// Connects URL endpoints to controller functions for Subjects

const express = require("express");
const router  = express.Router();

const {
  getAllSubjects,
  getSubjectById,
  createSubject,
  updateSubject,
  deleteSubject,
} = require("../controllers/subjectController");

const { getTasksBySubject } = require("../controllers/taskController");

// /api/subjects
router.route("/")
  .get(getAllSubjects)    // GET  /api/subjects
  .post(createSubject);  // POST /api/subjects

// /api/subjects/:id
router.route("/:id")
  .get(getSubjectById)    // GET    /api/subjects/:id
  .put(updateSubject)     // PUT    /api/subjects/:id
  .delete(deleteSubject); // DELETE /api/subjects/:id

// /api/subjects/:id/tasks  — bonus endpoint
router.get("/:id/tasks", getTasksBySubject);

module.exports = router;
