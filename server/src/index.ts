
import sponsorsRouter from "./routes/sponsors.js";
import propertiesRouter from "./routes/properties.js";
import { pool } from "./db.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Properties API routes
app.use("/api/properties", propertiesRouter);
app.use("/api/sponsors", sponsorsRouter);

// Health check endpoint
// Database health check
app.get("/health/db", async (_req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");

    res.status(200).json({
      status: "success",
      database: "connected",
      time: result.rows[0].current_time,
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    res.status(503).json({
      status: "error",
      database: "disconnected",
    });
  }
});
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "Neighborhood Listing API is running!",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
