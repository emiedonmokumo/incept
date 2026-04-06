import { GoogleGenAI } from "@google/genai";

interface RequestBody {
  startupName: string;
  industry: string;
  problem: string;
  targetMarket: string;
  fundingStage?: string;
  teamStructure?: string;
}

interface PlanResponse {
  valueProposition: string;
  businessModel: string;
  keyMilestones: string[];
  recommendedTools: string[];
}

export default async function handler(
  req: any,
  res: any
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body: RequestBody = req.body;

    if (!body.startupName || !body.industry || !body.problem || !body.targetMarket) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "API key not configured" });
    }

    const genAI = new GoogleGenAI({ apiKey });

    const prompt = `Generate a startup plan for a company with the following details:
- Startup Name: ${body.startupName}
- Industry: ${body.industry}
- Problem Statement: ${body.problem}
- Target Market: ${body.targetMarket}
${body.fundingStage ? `- Funding Stage: ${body.fundingStage}` : ""}
${body.teamStructure ? `- Team Structure: ${body.teamStructure}` : ""}

Please respond with ONLY valid JSON in this exact format:
{
  "valueProposition": "A clear value proposition statement",
  "businessModel": "Suggested business model and monetization strategy",
  "keyMilestones": ["Milestone 1", "Milestone 2", "Milestone 3", "Milestone 4", "Milestone 5"],
  "recommendedTools": ["Tool 1", "Tool 2", "Tool 3", "Tool 4", "Tool 5", "Tool 6"]
}`;

    const result = await genAI.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            valueProposition: { type: "string" },
            businessModel: { type: "string" },
            keyMilestones: {
              type: "array",
              items: { type: "string" },
            },
            recommendedTools: {
              type: "array",
              items: { type: "string" },
            },
          },
          required: ["valueProposition", "businessModel", "keyMilestones", "recommendedTools"],
        },
      },
    });

    const responseText = result.text ?? "{}";
    const plan: PlanResponse = JSON.parse(responseText);

    res.status(200).json(plan);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}