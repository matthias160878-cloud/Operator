import { describe, expect, it } from "vitest";
import { runMarketingDay } from "@/lib/agents/marketingDay";
import { AGENTS } from "@/lib/agents/types";
import { prisma } from "@/lib/db";

describe("Marketing-Team", () => {
  it("hat 36 Agenten", () => {
    expect(AGENTS).toHaveLength(36);
  });

  it("führt alle Phasen im Vorlagen-Modus aus", async () => {
    const ws = await prisma.workspace.create({ data: { name: "Test", slug: `mkt-${Date.now()}` } });
    const phases = await runMarketingDay({ workspaceId: ws.id, topic: "KI im Marketing" });
    expect(phases).toHaveLength(5);
    const all = phases.flatMap((p) => p.results);
    expect(all).toHaveLength(17 + 2);
    expect(all.every((r) => r.ok)).toBe(true);
  });
});
