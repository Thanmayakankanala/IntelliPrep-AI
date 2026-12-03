import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { generateInterviewSet } from "../services/groq.js";

const router = Router();
const schema = z.object({
  role: z.string().trim().min(2).max(100),
  experience: z.string().trim().min(2).max(50),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  count: z.number().int().min(3).max(10),
  topics: z.string().trim().max(300).optional().default("")
});
router.post("/generate", requireAuth, async (req, res, next) => {
  try {
    const input = schema.parse(req.body);
    res.json({ ...await generateInterviewSet(input), generatedAt: new Date().toISOString() });
  } catch (error) { next(error); }
});
export default router;
