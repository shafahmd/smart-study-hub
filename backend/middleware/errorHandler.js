// middleware/errorHandler.js
// Central error handler — catches all errors passed via next(err)

const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // Mongoose validation error (e.g. missing required field)
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join(", ") });
  }

  // Mongoose duplicate key error (e.g. duplicate subject code)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({
      success: false,
      message: `A record with that ${field} already exists`,
    });
  }

  // Mongoose invalid ObjectId (e.g. /api/tasks/not-a-valid-id)
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }

  // Generic server error fallback
  res.status(500).json({ success: false, message: "Server error" });
};

module.exports = errorHandler;
