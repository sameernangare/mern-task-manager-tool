import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * @desc    Protect routes - allow access only to authenticated users
 * @usage   Add as middleware to protected routes
 */
const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    try {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(" ")[1];

      // Verify JWT token
      const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

      // Find user by ID from token payload (exclude password)
      req.user = await User.findById(decodedToken.id);

      // If user no longer exists
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      // Allow request to continue
      return next();
    } catch (error) {
      console.error("JWT verification failed:", error.message);
      return res.status(401).json({
        success: false,
        message: "Not authorized, token invalid or expired",
      });
    }
  }

  // No token found in request
  return res.status(401).json({
    success: false,
    message: "Not authorized, no token provided",
  });
};

export default protect;
