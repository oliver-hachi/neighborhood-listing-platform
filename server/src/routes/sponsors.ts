
import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET all sponsors
router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM sponsors ORDER BY created_at DESC"
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching sponsors:", error);
    res.status(500).json({ error: "Failed to fetch sponsors" });
  }
});

// GET one sponsor by ID
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM sponsors WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: "Sponsor not found" });
      return;
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching sponsor:", error);
    res.status(500).json({ error: "Failed to fetch sponsor" });
  }
});

// POST a new sponsor
router.post("/", async (req, res) => {
  try {
    const { name, logoUrl, websiteUrl, description } = req.body;

    if (!name) {
      res.status(400).json({ error: "Sponsor name is required" });
      return;
    }

    const result = await pool.query(
      `INSERT INTO sponsors (name, logo_url, website_url, description)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, logoUrl || null, websiteUrl || null, description || null]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating sponsor:", error);
    res.status(500).json({ error: "Failed to create sponsor" });
  }
});

export default router;
