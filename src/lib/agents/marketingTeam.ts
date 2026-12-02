import { generateJson } from "@/lib/ai/generateJson";
import { brandContextPrompt, type BrandDNA } from "@/lib/brand";
import { getAgentDefinition, type AgentKey } from "@/lib/agents/types";

/**
 * Marketing-Team-Agenten (Erweiterung auf 36 Agenten). Alle teilen dasselbe
 * Muster: Thema + Brand DNA rein, strukturierte Liste raus. Ohne KI-Schlüssel
 * liefert `fallback` einen deterministischen Vorlagen-Entwurf.
 */

export type MarketingAgentKey = Extract<
  AgentKey,
  | "brand-strategy"
  | "persona"
  | "competitor"
  | "campaign-planner"
  | "blog"
  | "newsletter"
  | "graphic"
  | "ad-copy"
  | "ad-targeting"
  | "keyword"
  | "backlink-pr"
  | "brand-voice-check"
  | "fact-check"
  | "repurpose"
  | "calendar"
  | "ab-test"
  | "weekly-report"
>;

export interface MarketingItem {
  title: string;
  detail: string;
}

export interface MarketingAgentResult {
  agent: MarketingAgentKey;
  items: MarketingItem[];
  provider: string;
}

interface Spec {
  /** Was der Agent liefert (für den KI-Prompt). */
  task: string;
  /** Vorlagen-Einträge; `{t}` wird durch das Thema ersetzt. */
  template: [string, string][];
}

const SPECS: Record<MarketingAgentKey, Spec> = {
  "brand-strategy": {
    task: "Positionierung, Tonalität und 3-5 Kernbotschaften",
    template: [
      ["Positionierung", "Wofür steht die Marke bei {t}?"],
      ["Tonalität", "Klar, sachlich, nahbar."],
      ["Kernbotschaft", "Der konkrete Nutzen von {t} in einem Satz."],
    ],
  },
  persona: {
    task: "2-3 Zielgruppen-Personas mit Bedürfnis, Einwand und Hauptkanal",
    template: [
      ["Einsteiger", "Sucht eine einfache Erklärung zu {t}."],
      ["Entscheider", "Will Aufwand und Ergebnis von {t} einschätzen."],
    ],
  },
  competitor: {
    task: "3-5 typische Wettbewerber-Ansätze und die Lücken, die man besetzen kann",
    template: [
      ["Typischer Ansatz", "Wettbewerber erklären {t} oberflächlich."],
      ["Lücke", "Konkrete Beispiele und Zahlen zu {t} fehlen."],
    ],
  },
  "campaign-planner": {
    task: "Kampagnenziel und Wochenplan (Mo-Fr) mit Kanal und Format",
    template: [
      ["Ziel", "Reichweite und Anfragen zu {t}."],
      ["Montag", "Hauptinhalt zu {t} veröffentlichen."],
      ["Mittwoch", "Kurzvideo mit Hook."],
      ["Freitag", "Zusammenfassung und Frage an die Community."],
    ],
  },
  blog: {
    task: "Blog-Artikel-Gliederung mit Überschriften und je 1-2 Sätzen Inhalt",
    template: [
      ["Einleitung", "Problem rund um {t} benennen."],
      ["Hauptteil", "Lösung in 3 Schritten erklären."],
      ["Fazit", "Nächster Schritt für Leser."],
    ],
  },
  newsletter: {
    task: "Newsletter mit Betreffzeilen-Varianten und Abschnitten",
    template: [
      ["Betreff A", "{t}: das Wichtigste in 2 Minuten"],
      ["Betreff B", "Was bei {t} wirklich zählt"],
      ["Abschnitt", "Kurzer Nutzen, ein Beispiel, ein Link."],
    ],
  },
  graphic: {
    task: "Grafik-Konzepte für Post oder Karussell (Motiv, Text auf dem Bild, Stil)",
    template: [
      ["Titelbild", "Großer Titel zu {t}, ruhiger Hintergrund."],
      ["Folie 2-4", "Je ein Punkt, ein Satz pro Folie."],
      ["Abschluss", "Handlungsaufforderung."],
    ],
  },
  "ad-copy": {
    task: "3 Anzeigentexte mit Überschrift, Haupttext und Call-to-Action; keine unbelegten Versprechen",
    template: [
      ["Variante A", "Überschrift zu {t}, Nutzen, Call-to-Action."],
      ["Variante B", "Frage-Einstieg zu {t}, Beleg, Call-to-Action."],
    ],
  },
  "ad-targeting": {
    task: "Zielgruppen-Segmente, Plattform und Tagesbudget-Vorschlag mit Begründung",
    template: [
      ["Segment", "Interessen rund um {t}."],
      ["Budget", "Klein starten, nach 3 Tagen anhand der Ergebnisse anpassen."],
    ],
  },
  keyword: {
    task: "Keyword-Cluster mit Suchintention (informativ, vergleichend, kaufnah)",
    template: [
      ["Hauptkeyword", "{t}"],
      ["Frage-Keywords", "was ist {t}, wie funktioniert {t}"],
      ["Kaufnah", "{t} Anbieter, {t} Kosten"],
    ],
  },
  "backlink-pr": {
    task: "Mögliche PR-Anlässe und Backlink-Quellen als Outreach-Liste (keine erfundenen Kontakte)",
    template: [
      ["Fachportale", "Gastbeitrag zu {t} anbieten."],
      ["Verzeichnisse", "Passende Branchenverzeichnisse prüfen."],
    ],
  },
  "brand-voice-check": {
    task: "Abweichungen des Textes von Tonalität und Regeln der Brand DNA mit Verbesserungsvorschlag",
    template: [["Prüfung", "Kein KI-Schlüssel: Text bitte manuell gegen die Brand DNA lesen."]],
  },
  "fact-check": {
    task: "Prüfbare Aussagen, Zahlen und rechtlich heikle Formulierungen des Textes, je mit Hinweis was belegt werden muss",
    template: [["Prüfung", "Kein KI-Schlüssel: Zahlen und Versprechen im Text manuell belegen."]],
  },
  repurpose: {
    task: "Aus einem Inhalt Formate für LinkedIn, Instagram, X und Kurzvideo ableiten",
    template: [
      ["LinkedIn", "Fachlicher Beitrag zu {t}."],
      ["Instagram", "Karussell mit den Kernpunkten."],
      ["Kurzvideo", "30-Sekunden-Version mit Hook."],
    ],
  },
  calendar: {
    task: "Posting-Termine der Woche mit Uhrzeit und Kanal",
    template: [
      ["Mo 09:00", "Hauptinhalt zu {t}"],
      ["Mi 12:00", "Kurzvideo"],
      ["Fr 17:00", "Community-Frage"],
    ],
  },
  "ab-test": {
    task: "2-3 A/B-Tests mit Hypothese, Variante A/B und Erfolgskennzahl",
    template: [
      ["Hook-Test", "Variante A direkt, Variante B Frage; Kennzahl: Wiedergabedauer."],
      ["Titel-Test", "Zwei Titel zu {t}; Kennzahl: Klickrate."],
    ],
  },
  "weekly-report": {
    task: "Wochenbericht mit Ergebnissen, Auffälligkeiten und 3 nächsten Schritten",
    template: [
      ["Ergebnisse", "Kennzahlen der Woche aus Analytics einsetzen."],
      ["Nächste Schritte", "Besten Inhalt wiederholen, schwächsten überarbeiten."],
    ],
  },
};

export const MARKETING_AGENT_KEYS = Object.keys(SPECS) as MarketingAgentKey[];

function fill(template: [string, string][], topic: string): MarketingItem[] {
  return template.map(([title, detail]) => ({
    title,
    detail: detail.replaceAll("{t}", topic),
  }));
}

export async function runMarketingAgent(input: {
  agent: MarketingAgentKey;
  topic: string;
  brand?: BrandDNA | null;
  /** Optionaler Text, auf den sich der Agent bezieht (z. B. für Prüf-Agenten). */
  context?: string;
}): Promise<MarketingAgentResult> {
  const spec = SPECS[input.agent];
  const def = getAgentDefinition(input.agent);
  const { data, provider } = await generateJson<MarketingItem[]>({
    system: `Du bist der ${def.name} von SECRET 58. ${def.description} Keine erfundenen Fakten oder Zahlen.`,
    prompt: [
      brandContextPrompt(input.brand ?? null),
      `Thema: ${input.topic}`,
      input.context ? `Bezugstext:\n${input.context}` : "",
      `Liefere: ${spec.task}.`,
      'Gib ein JSON-Array zurück, je Eintrag { "title": string, "detail": string }.',
    ]
      .filter(Boolean)
      .join("\n"),
    fallback: () => fill(spec.template, input.topic),
  });
  const items = Array.isArray(data) && data.length > 0 ? data : fill(spec.template, input.topic);
  return { agent: input.agent, items, provider };
}
