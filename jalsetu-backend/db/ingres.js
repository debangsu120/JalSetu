let pool = null;
let odbcModule = null;

const connectIngres = async () => {
  const dsn = process.env.INGRES_DSN || "INGRES"; // e.g., DSN configured in ODBC Data Sources
  const connectionString = process.env.INGRES_CONNECTION_STRING || `DSN=${dsn};`;
  try {
    if (!odbcModule) {
      // Attempt dynamic import so the app works without node-odbc installed
      odbcModule = await import("node-odbc").then(m => m.default || m).catch(() => null);
    }
    if (!odbcModule) throw new Error("node-odbc not installed");
    pool = await odbcModule.pool(connectionString);
    console.log("✅ Connected to Ingres via ODBC pool");
  } catch (err) {
    console.warn("⚠️  Ingres connection disabled or failed. Using mock data. Details:", err.message);
  }
};

export const ingresQuery = async (sql, params = []) => {
  if (!pool) {
    // mock fallback for local dev without DB
    if (sql.toLowerCase().includes("from groundwater")) {
      return {
        count: 2,
        rows: [
          { state: "Maharashtra", district: "Pune", level_m: 12.4, updated_at: "2025-01-10" },
          { state: "Gujarat", district: "Ahmedabad", level_m: 9.8, updated_at: "2025-01-11" },
        ],
      };
    }
    return { count: 0, rows: [] };
  }
  const result = await pool.query(sql, params);
  return { count: result.count, rows: result }; // node-odbc returns array-like
};

export default connectIngres;


