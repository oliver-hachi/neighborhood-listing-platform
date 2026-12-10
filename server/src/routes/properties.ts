
import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET all properties
router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM properties ORDER BY created_at DESC"
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

// GET one property by ID
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM properties WHERE id = $1",
      [req.params.id]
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
router.post("/", async (req, res) => {
  try {
    const {
      title,
      price,
      address,
      city,
      state,
      bedrooms,
      bathrooms,
      squareFeet,
      imageUrl,
      description,
    } = req.body;

    if (
      !title ||
      price == null ||
      !address ||
      !city ||
      !state ||
      bedrooms == null ||
      bathrooms == null ||
      squareFeet == null
    ) {
      res.status(400).json({ error: "Missing required property fields" });
      return;
    }

    const result = await pool.query(
      `INSERT INTO properties
        (title, price, address, city, state, bedrooms, bathrooms,
         square_feet, image_url, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        title,
        price,
        address,
        city,
        state,
        bedrooms,
        bathrooms,
        squareFeet,
        imageUrl || null,
        description || null,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating property:", error);
    res.status(500).json({ error: "Failed to create property" });
  }
});

export default router;
