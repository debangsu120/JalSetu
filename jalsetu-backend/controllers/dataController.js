import { ingresQuery } from "../db/ingres.js";

export const getGroundwater = async (req, res, next) => {
  try {
    const { state } = req.query;
    let sql = "SELECT state, district, level_m, updated_at FROM groundwater";
    const params = [];
    if (state) {
      sql += " WHERE state = ?";
      params.push(state);
    }
    sql += " FETCH FIRST 25 ROWS ONLY";
    const result = await ingresQuery(sql, params);
    res.json({ count: result.count, rows: result.rows });
  } catch (err) {
    next(err);
  }
};


