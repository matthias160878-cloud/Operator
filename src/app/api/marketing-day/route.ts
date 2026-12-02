import { NextResponse } from "next/server";
import { getCurrentWorkspaceId } from "@/lib/workspace";
import { runMarketingDay } from "@/lib/agents/marketingDay";
import { marketingDaySchema } from "@/lib/api/schemas";

export const maxDuration = 300;

/** Startet den Marketing-Tag (alle Phasen, Entwürfe ohne Veröffentlichung). */
export async function POST(request: Request) {
  const workspaceId = await getCurrentWorkspaceId();
  const parsed = marketingDaySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Ungültige Eingabe." },
      { status: 400 }
    );
  }
  try {
    const phases = await runMarketingDay({ workspaceId, topic: parsed.data.topic });
    return NextResponse.json({ phases });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Marketing-Tag fehlgeschlagen." },
      { status: 500 }
    );
  }
}
