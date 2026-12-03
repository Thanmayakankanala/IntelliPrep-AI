import Groq from "groq-sdk";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generateInterviewSet(input) {
  const prompt = `Create exactly ${input.count} distinct interview questions.
Role: ${input.role}
Experience: ${input.experience}
Difficulty: ${input.difficulty}
Topics: ${input.topics || "balanced role-specific topics"}

Return only JSON with this shape:
{"title":"short title","questions":[{"question":"...","category":"...","what_interviewer_checks":"...","answer_outline":["...","..."],"sample_answer":"..."}]}
Keep answers concise and educational. Do not invent personal experience for the candidate.`;
  const response = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    temperature: 0.6,
    max_tokens: 3500,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: "You are a supportive interview coach. Return valid JSON matching the user's schema." },
      { role: "user", content: prompt }
    ]
  });
  const raw = response.choices?.[0]?.message?.content;
  if (!raw) throw new Error("AI provider returned an empty response.");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.questions)) throw new Error("AI response did not include questions.");
  return parsed;
}
