
import { readFile } from "node:fs/promises";
import { pool } from "../db.js";

async function runMigrations() {
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename VARCHAR(255) PRIMARY KEY,
        applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const migrationFiles = [
      "001_create_properties.sql",
      "002_create_sponsors.sql",
      "003_add_database_security.sql",
      "004_enable_row_level_security.sql",
    ];

    for (const file of migrationFiles) {
      const result = await client.query(
        "SELECT filename FROM schema_migrations WHERE filename = $1",
        [file]
      );

      if (result.rowCount && result.rowCount > 0) {
        console.log(`Skipping ${file} (already applied).`);
        continue;
      }

      const sql = await readFile(
        new URL(`./migrations/${file}`, import.meta.url),
        "utf8"
      );

      await client.query("BEGIN");

      try {
        await client.query(sql);

        await client.query(
          "INSERT INTO schema_migrations (filename) VALUES ($1)",
          [file]
        );

        await client.query("COMMIT");

        console.log(`Migration ${file} completed successfully!`);
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }
  } catch (error) {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

runMigrations();
