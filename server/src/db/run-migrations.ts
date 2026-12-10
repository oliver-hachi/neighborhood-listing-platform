import { readFile } from "node:fs/promises";
import { pool } from "../db.js";

async function runMigrations() {
  try {
    const migrationFiles = [
      "001_create_properties.sql",
      "002_create_sponsors.sql",
    ];

    for (const file of migrationFiles) {
      const sql = await readFile(
        new URL(`./migrations/${file}`, import.meta.url),
        "utf8"
      );

      await pool.query(sql);

      console.log(`Migration ${file} completed successfully!`);
    }
  } catch (error) {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

runMigrations();