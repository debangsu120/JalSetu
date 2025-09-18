import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import { errorHandler, notFound } from "./utils/errorHandler.js";
import assistantRoutes from "./routes/assistantRoutes.js";
import dataRoutes from "./routes/dataRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import connectIngres from "./db/ingres.js";
import connectMongoDB from "./db/mongodb.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// DB connect
await connectIngres();
await connectMongoDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health
app.get("/api/health", (req, res) => {
  res.json({ ok: true, name: "JalSetu Backend", time: new Date().toISOString() });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/assistant", assistantRoutes);
app.use("/api/data", dataRoutes);

// 404 and Error handler
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
});


