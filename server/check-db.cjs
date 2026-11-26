let pool;

try {
  pool = require("./db.cjs");
} catch (error) {
  // Give a clear setup step when the local database URL has not been added yet.
  console.error(error.message);
  process.exit(1);
}

async function checkDatabase() {
  try {
    // A successful row means the backend can connect and run a query.
    const result = await pool.query("SELECT 1 AS connected");
    console.log("PostgreSQL connection successful:", result.rows[0]);

    // List existing table names so we can check before designing a staff table.
    const tables = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = current_schema()
        AND table_type = 'BASE TABLE'
      ORDER BY table_name
    `);
    console.log("Tables in the current schema:", tables.rows.map((row) => row.table_name));
  } catch (error) {
    // Avoid printing connection strings or other secret configuration.
    console.error("Database check failed:", error.code || error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

checkDatabase();
