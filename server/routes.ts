import type { Express } from "express";
import { createServer, type Server } from "http";
import { recommendationRequestSchema } from "@shared/schema";
import { generateVIMRecommendation } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // VIM Stack Recommendation endpoint
  app.post("/api/recommend", async (req, res) => {
    try {
      // Validate request body
      const validatedRequest = recommendationRequestSchema.parse(req.body);
      
      // Generate recommendation using OpenAI
      const recommendation = await generateVIMRecommendation(
        validatedRequest.industry,
        validatedRequest.division || "",
        validatedRequest.subgroup || ""
      );

      res.json({ ok: true, data: recommendation });
    } catch (error) {
      console.error("Error generating recommendation:", error);
      
      res.status(500).json({
        ok: false,
        error: error instanceof Error ? error.message : "Failed to generate recommendation",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
