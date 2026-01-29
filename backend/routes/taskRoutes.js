import express from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTaskById,
} from "../controllers/taskController.js";
import protect from "../middleware/auth.js";

const router = express.Router();

/**
 * Task Routes
 * -----------
 * All routes are protected
 * A user must be authenticated to access tasks
 */

// Get all tasks for logged-in user
// GET /api/tasks
router.get("/", protect, getTasks);

// Create a new task
// POST /api/tasks
router.post("/", protect, createTask);

// Update a task by ID
// PUT /api/tasks/:id
router.put("/:id", protect, updateTask);

// Delete a task by ID
// DELETE /api/tasks/:id
router.delete("/:id", protect, deleteTask);

// Get a single task by ID
// GET /api/tasks/:id
router.get("/:id", protect, getTaskById);

export default router;
