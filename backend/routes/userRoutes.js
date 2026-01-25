import express from "express";
import {
  getCurrentUser,
  loginUser,
  registerUser,
  updateUser,
  updateUserPassword,
} from "../controllers/userController.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// --- PUBLIC ROUTES --- //

// Register a new user
// POST /api/users/register
router.post("/register", registerUser);

// Login user & return JWT
// POST /api/users/login
router.post("/login", loginUser);

// --- PRIVATE ROUTES --- //

// Get currently logged-in user
// GET /api/users/me
router.get("/me", protect, getCurrentUser);

// Update user profile (name, email, etc.)
// PUT /api/users/profile
router.put("/profile", protect, updateUser);

// Update user password
// PUT /api/users/password
router.put("/password", protect, updateUserPassword);

export default router;
