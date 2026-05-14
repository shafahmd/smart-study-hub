// ─────────────────────────────────────────────
//  server.js  –  Smart Study Hub API Entry Point
// ─────────────────────────────────────────────

// 1. Load environment variables from .env file
const dotenv = require("dotenv");
dotenv.config();

// 2. Import required packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// 3. Import route files
const subjectRoutes = require("./routes/subjects");
const taskRoutes = require("./routes/tasks");
const noteRoutes = require("./routes/notes");

// 4. Import error handler middleware
const errorHandler = require("./middleware/errorHandler");

// 5. Create the Express app
const app = express();

// ── Middleware ──────────────────────────────────
app.use(cors());              // Allow requests from the React frontend
app.use(express.json());      // Parse incoming JSON request bodies

// ── Routes ──────────────────────────────────────
app.use("/api/subjects", subjectRoutes);
app.use("/api/tasks",    taskRoutes);
app.use("/api/notes",    noteRoutes);

// ── Health check route ──────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "Smart Study Hub API is running ✅" });
});

// ── Error handler (must be last middleware) ─────
app.use(errorHandler);

// ── Connect to MongoDB then start server ────────
const PORT     = process.env.PORT     || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
