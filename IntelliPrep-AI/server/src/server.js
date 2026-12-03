import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { ZodError } from "zod";
import { connectDatabase } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import interviewRoutes from "./routes/interviews.js";

const app = express();
app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",").map(s => s.trim()) }));
app.use(express.json({ limit: "20kb" }));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 120, standardHeaders: "draft-7", legacyHeaders: false }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "intelliprep-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/interviews", interviewRoutes);
app.use((err, _req, res, _next) => {
  if (err instanceof ZodError) return res.status(400).json({ message: "Please check submitted details.", errors: err.issues });
  if (err?.code === 11000) return res.status(409).json({ message: "Email already registered." });
  console.error(err);
  res.status(err.status || 500).json({ message: err.status ? err.message : "Something went wrong. Please try again." });
});
const port = Number(process.env.PORT || 5000);
connectDatabase().then(() => app.listen(port, () => console.log(`API listening on ${port}`)))
  .catch(error => { console.error("Startup failed:", error.message); process.exit(1); });
