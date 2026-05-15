// controllers/taskController.js
// Contains business logic for Task API endpoints (with filtering support)

const Task = require("../models/Task");

// ── GET /api/tasks ────────────────────────────────────────
// Returns all tasks. Supports optional query filters:
//   ?status=pending     → only pending tasks
//   ?priority=high      → only high priority tasks
//   ?status=done&priority=low  → combine both
const getAllTasks = async (req, res, next) => {
  try {
    const filter = {};

    // If ?status= is provided, add it to the filter
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // If ?priority= is provided, add it to the filter
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    // populate("subject") replaces the subject ID with the full subject object
    const tasks = await Task.find(filter)
      .populate("subject", "name code")
      .sort({ deadline: 1 }); // Sort by nearest deadline first

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/tasks/:id ────────────────────────────────────
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("subject", "name code");

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/tasks ───────────────────────────────────────
const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    // Populate subject info before sending back
    await task.populate("subject", "name code");
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/tasks/:id ────────────────────────────────────
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("subject", "name code");

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/tasks/:id ─────────────────────────────────
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/subjects/:id/tasks ───────────────────────────
// Returns all tasks that belong to a specific subject
const getTasksBySubject = async (req, res, next) => {
  try {
    const tasks = await Task.find({ subject: req.params.id })
      .populate("subject", "name code")
      .sort({ deadline: 1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTasksBySubject,
};
