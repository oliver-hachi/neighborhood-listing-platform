
import { withPublicRole } from "../utils/withPublicRole.js";
import { Router } from "express";

const router = Router();

// GET all approved properties
router.get("/", async (_req, res) => {
  try {
    const result = await withPublicRole((client) =>
      client.query(
        `SELECT id, title, price, address, city, state,
                bedrooms, bathrooms, square_feet, image_url,
                description, created_at, updated_at
         FROM properties
         ORDER BY created_at DESC`
      )
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

// GET one approved property by ID
router.get("/:id", async (req, res) => {
  try {
    const result = await withPublicRole((client) =>
      client.query(
        `SELECT id, title, price, address, city, state,
                bedrooms, bathrooms, square_feet, image_url,
                description, created_at, updated_at
         FROM properties
         WHERE id = $1`,
        [req.params.id]
      )
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: "Property not found" });
      return;
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching property:", error);
    res.status(500).json({ error: "Failed to fetch property" });
  }
});

// POST a new property
// Authentication is required before property creation is allowed.
router.post("/", (_req, res) => {
  res.status(401).json({
    error: "Authentication is required to create a property",
  });
});

export default router;
