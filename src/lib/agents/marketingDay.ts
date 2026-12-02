import { runAgent } from "@/lib/agents/runner";
import { generateHooks } from "@/lib/agents/hookAgent";
import { generateHashtags } from "@/lib/agents/hashtagAgent";
import { getBrandDNA } from "@/lib/brand";
import type { AgentKey } from "@/lib/agents/types";
import {
  runMarketingAgent,
  type MarketingAgentKey,
  type MarketingItem,
} from "@/lib/agents/marketingTeam";

/**
 * Tagesablauf des Marketing-Teams: Phasen laufen nacheinander, die Agenten
 * einer Phase parallel. Ein fehlschlagender Agent stoppt die Phase nicht.
 * Es wird nichts veröffentlicht — das Ergebnis sind Entwürfe zur Freigabe.
 */

export interface DayAgentResult {
  agent: AgentKey;
  ok: boolean;
  items?: MarketingItem[];
  error?: string;
}

export interface DayPhaseResult {
  phase: string;
  results: DayAgentResult[];
}

const PHASES: { phase: string; agents: (MarketingAgentKey | "hook" | "hashtag")[] }[] = [
  { phase: "Strategie", agents: ["brand-strategy", "persona", "competitor", "campaign-planner"] },
  { phase: "Produktion", agents: ["blog", "newsletter", "graphic", "ad-copy", "ad-targeting", "hook"] },
  { phase: "SEO", agents: ["keyword", "backlink-pr"] },
  {
    phase: "Qualität & Verteilung",
    agents: ["brand-voice-check", "fact-check", "repurpose", "calendar", "hashtag", "ab-test"],
  },
  { phase: "Auswertung", agents: ["weekly-report"] },
];

export async function runMarketingDay(input: {
  workspaceId: string;
  topic: string;
}): Promise<DayPhaseResult[]> {
  const brand = await getBrandDNA(input.workspaceId);
  const done: DayPhaseResult[] = [];
  let draftText = "";

  for (const { phase, agents } of PHASES) {
    const settled = await Promise.all(
      agents.map(async (agent): Promise<DayAgentResult> => {
        const task = `Marketing-Tag (${phase}): ${input.topic}`;
        try {
          const items = await runAgent(agent, input.workspaceId, task, async () => {
            if (agent === "hook") {
              const { hooks } = await generateHooks({ topic: input.topic, brand });
              return hooks.map((h) => ({ title: h.type, detail: h.text }));
            }
            if (agent === "hashtag") {
              const { result } = await generateHashtags({ topic: input.topic, brand });
              return result.hashtags.map((t) => ({ title: t, detail: "" }));
            }
            const res = await runMarketingAgent({
              agent,
              topic: input.topic,
              brand,
              context: draftText || undefined,
            });
            return res.items;
          });
          return { agent, ok: true, items };
        } catch (error) {
          return {
            agent,
            ok: false,
            error: error instanceof Error ? error.message : "Unbekannter Fehler",
          };
        }
      })
    );
    // Entwürfe der Produktion dienen den Prüf-Agenten als Bezugstext.
    if (phase === "Produktion") {
      draftText = settled
        .filter((r) => r.ok && r.agent !== "ad-targeting")
        .flatMap((r) => r.items ?? [])
        .map((i) => `${i.title}: ${i.detail}`)
        .join("\n");
    }
    done.push({ phase, results: settled });
  }
  return done;
}
