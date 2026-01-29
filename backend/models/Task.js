import mongoose from "mongoose";

/**
 * Task Schema
 * -----------
 * Represents a single task belonging to a user
 */
const TaskSchema = new mongoose.Schema(
  {
    // Short title of the task
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Optional detailed description
    description: {
      type: String,
      trim: true,
      default: "",
    },

    // Task priority level
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    // Optional deadline for the task
    dueDate: {
      type: Date,
    },

    // Reference to the user who owns this task
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // improves user-task query performance
    },

    // Task completion status
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  },
);

// Prevent model overwrite errors in development
const Task = mongoose.models.Task || mongoose.model("Task", TaskSchema);

export default Task;
