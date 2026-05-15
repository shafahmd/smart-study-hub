// routes/tasks.js
// Connects URL endpoints to controller functions for Tasks

const express = require("express");
const router  = express.Router();

const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

// /api/tasks  (also supports ?status= and ?priority= query filters)
router.route("/")
  .get(getAllTasks)   // GET  /api/tasks
  .post(createTask); // POST /api/tasks

// /api/tasks/:id
router.route("/:id")
  .get(getTaskById)    // GET    /api/tasks/:id
  .put(updateTask)     // PUT    /api/tasks/:id
  .delete(deleteTask); // DELETE /api/tasks/:id

module.exports = router;
