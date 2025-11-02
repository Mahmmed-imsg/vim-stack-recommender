import { z } from "zod";

// Tool schema for recommendations
export const toolSchema = z.object({
  name: z.string(),
  logo: z.string().optional(),
  category: z.string(),
});

// VIM item schema
export const vimItemSchema = z.object({
  name: z.string(),
  why: z.string(),
  tools: z.array(toolSchema).optional(),
});

// VIM pillar schema
export const vimPillarSchema = z.object({
  label: z.string(),
  items: z.array(vimItemSchema),
});

// Stakeholder schema
export const stakeholderSchema = z.object({
  role: z.string(),
  needs: z.string(),
});

// Classification schema
export const classificationSchema = z.object({
  system: z.string(),
  path: z.array(z.string()),
});

// Theme schema
export const themeSchema = z.object({
  primary: z.string(),
  secondary: z.string(),
  accents: z.array(z.string()),
});

// Visuals schema
export const visualsSchema = z.object({
  theme: themeSchema,
  badges: z.array(z.string()),
});

// Complete recommendation response schema
export const recommendationSchema = z.object({
  industry: z.string(),
  classification: classificationSchema,
  vim_map: z.object({
    venture_build: vimPillarSchema,
    venture_launch: vimPillarSchema,
    cross_cutting: vimPillarSchema,
  }),
  stakeholders: z.object({
    entrepreneurs: z.array(stakeholderSchema),
    investors: z.array(stakeholderSchema),
    validators: z.array(stakeholderSchema),
    partners: z.array(stakeholderSchema),
  }),
  visuals: visualsSchema,
  quick_start: z.array(z.string()),
});

// Request schema
export const recommendationRequestSchema = z.object({
  industry: z.string(),
  division: z.string().optional(),
  subgroup: z.string().optional(),
});

// Type exports
export type Tool = z.infer<typeof toolSchema>;
export type VimItem = z.infer<typeof vimItemSchema>;
export type VimPillar = z.infer<typeof vimPillarSchema>;
export type Stakeholder = z.infer<typeof stakeholderSchema>;
export type Classification = z.infer<typeof classificationSchema>;
export type Theme = z.infer<typeof themeSchema>;
export type Visuals = z.infer<typeof visualsSchema>;
export type Recommendation = z.infer<typeof recommendationSchema>;
export type RecommendationRequest = z.infer<typeof recommendationRequestSchema>;
