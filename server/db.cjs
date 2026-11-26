const path = require("node:path");
const dotenv = require("dotenv");
const { Pool } = require("pg");

// Load the backend's local settings from the project root.
dotenv.config({ path: path.resolve(__dirname, "../.env") });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Copy .env.example to .env and add your PostgreSQL URL.");
}

// Keep the database connection on the server, never in React code.
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

module.exports = pool;
