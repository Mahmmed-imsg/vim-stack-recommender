import OpenAI from "openai";

// This is using Replit's AI Integrations service, which provides OpenAI-compatible API access
// without requiring your own OpenAI API key. Charges are billed to your Replit credits.
// Reference: blueprint:javascript_openai_ai_integrations
export const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
});

export async function generateVIMRecommendation(
  industry: string,
  division: string = "",
  subgroup: string = ""
) {
  const prompt = `
You are designing an AI-generated stack & workflow for the IMSG **Venture Intelligence Model (IMSG VIM)**.
Return **valid JSON only** matching the schema below (no markdown, no commentary).

User selection:
- Industry: ${industry}
- Division/Subgroup: ${division || "(none)"} / ${subgroup || "(none)"}

Constraints & Branding (very important):
- Use IMSG theme colors: primary #14b8a6 (teal), secondary #d946ef (magenta), accents #6d28d9, #86efac, #3b34a5.
- Refer to pillars & culture: TBPIEB (The Big Picture/Pie Is Extremely Big) and WBT with T&T (We Build Trust with Truth & Transparency).
- Map recommendations explicitly to VIM flows:
  • Venture Build (Engineering/Prototyping)
  • Venture Launch (Product Management)
  • Cross-Cutting (Governance, Security, IP, Risk)
- Include relevant tools (neutral & mix-and-match), e.g. OpenAI, GitHub, Replit, Bubble, n8n, Notion, Slack, Trello/Jira, Figma, Postgres, Pinecone, Airbyte, Supabase, BigQuery, Power BI, Mind-map tools, etc. Prefer neutral stance; multiple alternatives where sensible.
- Each tool: {name, logo (public logo URL or empty), category}
- Keep 5–8 concise bullet points per section. Be specific, pragmatic, and ROI-minded.

JSON schema to return:
{
  "industry": string,
  "classification": {
    "system": "ANZSIC" | "NAICS" | "ISIC" | "Other",
    "path": string[]
  },
  "vim_map": {
    "venture_build": {
      "label": "Venture Build (Engineering/Prototyping)",
      "items": [
        {"name": string, "why": string, "tools":[{"name":string,"logo":string,"category":string}]}
      ]
    },
    "venture_launch": {
      "label": "Venture Launch (Product Management)",
      "items": [
        {"name": string, "why": string, "tools":[{"name":string,"logo":string,"category":string}]}
      ]
    },
    "cross_cutting": {
      "label": "Cross-Cutting (Governance, Security, IP)",
      "items": [
        {"name": string, "why": string, "tools":[{"name":string,"logo":string,"category":string}]}
      ]
    }
  },
  "stakeholders": {
    "entrepreneurs":[{"role":string,"needs":string}],
    "investors":[{"role":string,"needs":string}],
    "validators":[{"role":string,"needs":string}],
    "partners":[{"role":string,"needs":string}]
  },
  "visuals": {
    "theme":{"primary":"#14b8a6","secondary":"#d946ef","accents":["#6d28d9","#86efac","#3b34a5"]},
    "badges":["IMSG","IMSG VIM","TBPIEB","WBT with T&T"]
  },
  "quick_start":[string,string,string]
}

Return only the JSON.
  `.trim();

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.3,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "You are a precise JSON API that returns ONLY valid JSON per the schema. Never include markdown fences.",
      },
      { role: "user", content: prompt },
    ],
  });

  const text = response.choices?.[0]?.message?.content?.trim() || "{}";

  // Try to parse safely
  try {
    return JSON.parse(text);
  } catch (e) {
    // Attempt to salvage by trimming code fences if present
    const cleaned = text.replace(/^```json\n?|```$/g, "").trim();
    return JSON.parse(cleaned);
  }
}
