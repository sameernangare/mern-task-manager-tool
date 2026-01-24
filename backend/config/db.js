/*
    Database connection utility
    ----------------------------
    Responsibility:
    - Establish a connection to MongoDB
    - Fail fast if connection is not possible
    - Export a reusable function for server startup
 */

/* =========================
   Import dependencies
   =========================
   - mongoose is an ODM (Object Data Modeling) library
   - It manages MongoDB connections, schemas, and models
*/
import mongoose from "mongoose";

/* =========================
   Connect to MongoDB
   =========================
   - Async function because DB connection is network-based
   - Must be awaited before starting the server
*/
export const connectDB = async () => {
  try {
    /* Attempt to connect to MongoDB using URI from .env
       - process.env.MONGO_URI is injected by dotenv
       - Mongoose internally handles connection pooling
    */
    await mongoose.connect(process.env.MONGO_URI);

    // Log success message once DB connection is established
    console.log("MongoDB Connected.");
  } catch (error) {
    /* If connection fails:
       - Log a readable error message
       - Stop the process to prevent running a broken server
    */
    console.error("MongoDB Connection Failed:", error.message);

    // Exit the Node.js process with failure code
    process.exit(1);
  }
};
