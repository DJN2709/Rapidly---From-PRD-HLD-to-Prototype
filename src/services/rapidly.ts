// rapidly.ts
// Pattern: Planner → Executor → Critic (+ Router), optional Tree-of-Thoughts layout exploration

import OpenAI from "openai";
import { z } from "zod";

const client = new OpenAI({ 
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || "",
  dangerouslyAllowBrowser: true // For client-side use
});

/* ----------------------------- Schemas ----------------------------- */

const DiagramTypeEnum = z.enum(["architecture", "flow", "sequence", "er"]);
const EngineEnum = z.enum(["mermaid", "plantuml", "excalidraw"]);
const LayoutEnum = z.enum(["TB", "LR", "BT", "RL", "AUTO"]);

const PlannerSpec = z.object({
  diagram_type: DiagramTypeEnum,
  entities: z.array(z.object({
    id: z.string(),
    label: z.string(),
    type: z.string().optional(),
  })),
  relations: z.array(z.object({
    from: z.string(),
    to: z.string(),
    label: z.string().optional(),
  })),
  groups: z.array(z.object({
    label: z.string(),
    members: z.array(z.string()),
  })).optional(),
  notes: z.array(z.string()).optional(),
  render: z.object({
    engine: EngineEnum.default("mermaid"),
    theme: z.string().default("neutral"),
    layout: LayoutEnum.default("TB")
  }).default({ engine: "mermaid", theme: "neutral", layout: "TB" }),
});

type PlannerSpecT = z.infer<typeof PlannerSpec>;

const CritiqueSchema = z.object({
  confidence: z.number().min(0).max(1),
  issues: z.array(z.string()),
  suggestions: z.array(z.object({
    type: z.enum(["entity_add", "entity_rename", "relation_add", "relation_rename", "relation_remove", "layout_change", "note_add"]),
    detail: z.string()
  })),
  apply_patch: z.boolean(),
  patched_spec: PlannerSpec.optional()
});

/* ----------------------------- System Prompts ----------------------------- */

const SYSTEM_PLANNER = `
You are the PLANNER. Extract a structured diagram spec from a product document.
Emit JSON ONLY that matches the PlannerSpec schema.
Rules:
- Pick one diagram_type: "flow" (process), "architecture" (components), "sequence" (interactions), or "er" (data).
- Identify key entities with stable ids and human-readable labels.
- Add relations with clear labels. Prefer fewer than 40 nodes.
- Include groups if logical (e.g., Frontend/Backend).
- render.engine="mermaid", layout in {TB, LR}. Keep it simple first.
`;

const SYSTEM_EXECUTOR = `
You are the EXECUTOR. Convert the spec to a Mermaid diagram string.
Rules:
- For "flow": use flowchart with directional arrows.
- For "architecture": use graph LR/TB with subgraphs for groups.
- For "sequence": use sequenceDiagram with participants.
- For "er": use erDiagram.
Output JSON: { "mermaid": "..." , "title": "..." }
`;

const SYSTEM_CRITIC = `
You are the CRITIC. Evaluate the diagram for completeness, correctness, readability.
Checklist:
- Coverage of major sections/entities from the doc?
- Dangling or duplicate nodes/edges?
- Labels readable and specific?
- <= 40 nodes? Layout sensible? Groups helpful?
- Are assumptions/notes captured?
Return JSON with:
{
 "confidence": 0..1,
 "issues": [..],
 "suggestions": [{ "type": "...", "detail": "..." }],
 "apply_patch": <bool>,
 "patched_spec": <optional updated spec if small, surgical fixes>
}
If confident >= 0.75 and no blocking issues, set apply_patch=false.
`;

const SYSTEM_ROUTER = `
You are the ROUTER. Decide if this output needs human review.
Return ONLY JSON: { "route": "auto" | "human", "reason": "..."}
Route to "human" if confidence < 0.75, or policy flags appear (PII/PCI/SOX, legal, privacy, security, medical).
`;

/* ----------------------------- Helpers ----------------------------- */

async function jsonChat(system: string, user: string, responseFormat?: any) {
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [{ role: "system", content: system }, { role: "user", content: user }],
    response_format: responseFormat || { type: "json_object" }
  });
  const txt = res.choices[0]?.message?.content || "{}";
  return JSON.parse(txt);
}

/* ----------------------------- Planner ----------------------------- */

export async function planSpecFromDoc(doc: string): Promise<PlannerSpecT> {
  const user = `
Document:
"""
${doc}
"""

Output a single JSON object matching the PlannerSpec.`;
  const raw = await jsonChat(SYSTEM_PLANNER, user);
  const parsed = PlannerSpec.safeParse(raw);
  if (!parsed.success) throw new Error("PlannerSpec validation failed: " + JSON.stringify(parsed.error.issues, null, 2));
  return parsed.data;
}

/* ----------------------------- Optional: Tree-of-Thoughts Layout ----------------------------- */

async function tryAlternativeLayouts(spec: PlannerSpecT, k = 2): Promise<PlannerSpecT> {
  const candidates: PlannerSpecT[] = [];
  const layouts: ("TB" | "LR")[] = ["TB", "LR"];
  const engines: ("mermaid"|"mermaid")[] = ["mermaid", "mermaid"];
  for (let i = 0; i < Math.min(k, layouts.length); i++) {
    candidates.push({
      ...spec,
      render: { ...spec.render, layout: layouts[i], engine: engines[i], theme: i === 0 ? "neutral" : "base" }
    });
  }

  let best = spec;
  let bestScore = -1;
  for (const c of candidates) {
    const exec = await executeToMermaid(c);
    const critique = await critiqueDiagram(c, exec.mermaid);
    if (critique.confidence > bestScore) {
      bestScore = critique.confidence;
      best = critique.apply_patch && critique.patched_spec ? critique.patched_spec : c;
    }
  }
  return best;
}

/* ----------------------------- Executor ----------------------------- */

export async function executeToMermaid(spec: PlannerSpecT): Promise<{ mermaid: string; title: string }> {
  const user = JSON.stringify(spec, null, 2);
  return await jsonChat(SYSTEM_EXECUTOR, user);
}

/* ----------------------------- Critic ----------------------------- */

export async function critiqueDiagram(spec: PlannerSpecT, mermaid: string) {
  const user = JSON.stringify({ spec, mermaid }, null, 2);
  const critique = await jsonChat(SYSTEM_CRITIC, user);
  const parsed = CritiqueSchema.safeParse(critique);
  if (!parsed.success) throw new Error("Critique validation failed: " + JSON.stringify(parsed.error.issues, null, 2));
  return parsed.data;
}

/* ----------------------------- Router ----------------------------- */

async function routeDecision(confidence: number, textForPolicyScan: string) {
  const routerJson = await jsonChat(
    SYSTEM_ROUTER,
    JSON.stringify({ confidence, text: textForPolicyScan }).slice(0, 8000)
  );
  return routerJson as { route: "auto" | "human"; reason: string };
}

/* ----------------------------- Main Orchestration ----------------------------- */

export async function runRapidly(inputDoc: string, opts?: { enableToT?: boolean }) {
  // 1) Planner
  let spec = await planSpecFromDoc(inputDoc);

  // 2) Optional: light ToT layout exploration (cheap)
  if (opts?.enableToT) {
    spec = await tryAlternativeLayouts(spec, 2);
  }

  // 3) Executor
  let exec = await executeToMermaid(spec);

  // 4) Critic (single pass Reflection)
  const critique = await critiqueDiagram(spec, exec.mermaid);
  if (critique.apply_patch && critique.patched_spec) {
    spec = critique.patched_spec;
    exec = await executeToMermaid(spec);
  }

  // 5) Router (HITL if needed)
  const router = await routeDecision(critique.confidence, `${inputDoc}\n\n${exec.mermaid}`);

  // 6) Output (markdown block you can render in your app)
  const md = [
    `# Rapidly — Diagram`,
    `**Type:** ${spec.diagram_type} | **Confidence:** ${(critique.confidence * 100).toFixed(0)}% | **Route:** ${router.route}`,
    ``,
    `\`\`\`mermaid`,
    exec.mermaid.trim(),
    `\`\`\``,
    ``,
    `### Notes`,
    ...(spec.notes || []).map(n => `- ${n}`),
    ``,
    `### Critic Findings`,
    ...(critique.issues || []).map(i => `- ${i}`),
  ].join("\n");

  return {
    route: router.route,
    reason: router.reason,
    spec,
    mermaid: exec.mermaid,
    confidence: critique.confidence,
    markdown: md,
    title: exec.title || "Generated Diagram",
    diagramType: spec.diagram_type,
    notes: spec.notes || [],
    issues: critique.issues || [],
  };
}


