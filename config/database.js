import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

// Neon database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // Neon ke liye required
  },
});

// Test connection
pool.connect()
  .then(() => console.log("🚀 Neon DB Connected Successfully"))
  .catch((err) => console.error("❌ DB Connection Error:", err.message));

export default pool;

