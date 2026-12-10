
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  user: process.env.DB_USER || "neighborhood_user",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "neighborhood_db",
  password: process.env.DB_PASSWORD || "neighborhood_dev_password",
  port: Number(process.env.DB_PORT) || 5432,
});
