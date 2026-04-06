export interface StartupFormData {
  startupName: string;
  industry: string;
  problem: string;
  targetMarket: string;
  fundingStage: string;
  teamStructure: string;
}

export interface GeneratedPlan {
  valueProposition: string;
  businessModel: string;
  keyMilestones: string[];
  recommendedTools: string[];
}

export async function generatePlan(formData: StartupFormData): Promise<GeneratedPlan> {
  const response = await fetch("/api/generatePlan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({...formData, apiKey: import.meta.env.GOOGLE_API_KEY}), // Pass the API key
  });

  if (!response.ok) {
    throw new Error("Failed to generate plan");
  }

  return response.json();
}
