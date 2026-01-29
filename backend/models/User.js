import mongoose from "mongoose";
import bcrypt from "bcryptjs";

/**
 * User Schema
 * -----------
 * Represents a registered user in the system
 */
const UserSchema = new mongoose.Schema({
  // User's display name
  name: {
    type: String,
    required: true,
  },

  // User's email address (used for login)
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  // Hashed password (excluded from queries by default)
  password: {
    type: String,
    required: true,
    select: false,
  },
});

/**
 * Pre-save middleware
 * -------------------
 * - Hashes password before saving to database
 * - Runs only when password is created or modified
 * - Hash password before saving
 */
UserSchema.pre("save", async function (next) {
  // Skip hashing if password is unchanged
  if (!this.isModified("password")) {
    return;
  }

  // Hash the password with salt rounds
  this.password = await bcrypt.hash(this.password, 10);
});

// Prevent model overwrite errors in development
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
