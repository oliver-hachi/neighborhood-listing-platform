

import { withPublicRole } from "../utils/withPublicRole.js";
import { Router } from "express";

const router = Router();

// GET all active sponsors
router.get("/", async (_req, res) => {
  try {
    const result = await withPublicRole((client) =>
      client.query(
        `SELECT id, name, logo_url, website_url, description,
                created_at, updated_at
         FROM sponsors
         ORDER BY created_at DESC`
      )
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching sponsors:", error);
    res.status(500).json({ error: "Failed to fetch sponsors" });
  }
});

// GET one active sponsor by ID
router.get("/:id", async (req, res) => {
  try {
    const result = await withPublicRole((client) =>
      client.query(
        `SELECT id, name, logo_url, website_url, description,
                created_at, updated_at
         FROM sponsors
         WHERE id = $1`,
        [req.params.id]
      )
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
// Admin authentication is required before sponsor creation is allowed.
router.post("/", (_req, res) => {
  res.status(401).json({
    error: "Authentication is required to create a sponsor",
  });
});

export default router;
