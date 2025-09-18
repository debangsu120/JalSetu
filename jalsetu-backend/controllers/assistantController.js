import { generateResponse } from "../services/groqService.js";
import { ingresQuery } from "../db/ingres.js";

export const handleAssistantQuery = async (req, res, next) => {
  try {
    const { query } = req.body || {};
    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "query is required" });
    }

    // Call Groq
    const ai = await generateResponse(query);

    // Pull a small set of related structured data from Ingres (example)
    const gw = await ingresQuery(
      "SELECT state, district, level_m, updated_at FROM groundwater FETCH FIRST 10 ROWS ONLY"
    );

    return res.json({
      success: true,
      answer: ai,
      related: gw.rows,
    });
  } catch (err) {
    next(err);
  }
};


