/*
    Entry point of the backend server
    Responsibilities:
    - Load environment variables
    - Create Express app
    - Register middleware & routes
    - Connect to database
    - Start HTTP server
*/

/* =========================
   1 Load environment variables
   =========================
   - Reads values from .env file
   - Populates process.env
   - Must be the FIRST import
*/
import "dotenv/config";

/* =========================
   2 Imports
   ========================= */
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";

/* =========================
   3 Create Express app
   =========================
   - app is the main server instance
*/
const app = express();

/* =========================
   4 Configuration
   =========================
   - Use PORT from environment
   - Fallback to 4000 for local dev
*/
const PORT = process.env.PORT || 4000;

/* =========================
   5 Global Middleware
   =========================
   - Middleware runs BEFORE routes and prepares incoming requests
*/
app.use(cors()); // Allow cross-origin requests (frontend ↔ backend)
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse form data

/* =========================
   6 Routes
   =========================
   - Useful to verify server status
*/
app.get("/", (req, res) => {
  res.send("API Running");
});

/* =========================
   7 Server startup
   =========================
   - Connect to DB first
   - Start listening ONLY if DB connects
*/
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start HTTP server
    app.listen(PORT, () => {
      console.log(`Server started on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1); // Exit if critical startup fails
  }
};

// Initialize server
startServer();
