export type AgentKey =
  | "content-brain"
  | "idea"
  | "trend"
  | "research"
  | "script"
  | "hook"
  | "voice"
  | "video"
  | "subtitle"
  | "thumbnail"
  | "hashtag"
  | "publishing"
  | "analytics"
  | "learning"
  | "growth"
  | "message"
  | "website-social"
  | "seo"
  | "inbox"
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
  | "weekly-report";

export interface AgentDefinition {
  key: AgentKey;
  name: string;
  description: string;
}

export const AGENTS: AgentDefinition[] = [
  {
    key: "content-brain",
    name: "ContentBrainAgent",
    description: "Analysiert Themen und erstellt vollständige Content-Pläne.",
  },
  {
    key: "idea",
    name: "IdeaAgent",
    description: "Generiert Content-Ideen, Themencluster und Serien.",
  },
  {
    key: "trend",
    name: "TrendAgent",
    description: "Recherchiert aktuelle Themen (sofern Datenquelle konfiguriert).",
  },
  {
    key: "research",
    name: "ResearchAgent",
    description: "Vertieft Recherche zu einem Thema für die Content-Strategie.",
  },
  {
    key: "script",
    name: "ScriptAgent",
    description: "Erstellt plattformgerechte Scripts (Hook–Problem–Value–Example–Payoff–CTA).",
  },
  {
    key: "hook",
    name: "HookAgent",
    description: "Erzeugt mehrere Hook-Varianten pro Content-Idee.",
  },
  {
    key: "voice",
    name: "VoiceAgent",
    description: "Erstellt Voiceover via ElevenLabs (sofern konfiguriert).",
  },
  {
    key: "video",
    name: "VideoAgent",
    description: "Orchestriert die Video-Pipeline über austauschbare Provider.",
  },
  {
    key: "subtitle",
    name: "SubtitleAgent",
    description: "Erzeugt Untertitel (SRT/VTT) aus einem Script.",
  },
  {
    key: "thumbnail",
    name: "ThumbnailAgent",
    description: "Entwirft Thumbnail-Konzepte für Bildgeneratoren.",
  },
  {
    key: "hashtag",
    name: "HashtagAgent",
    description: "Erzeugt Hashtags und Keywords je Plattform.",
  },
  {
    key: "publishing",
    name: "PublishingAgent",
    description: "Steuert den Publishing-Workflow (Draft bis Published).",
  },
  {
    key: "analytics",
    name: "AnalyticsAgent",
    description: "Aggregiert Performance-Kennzahlen je Content-Item.",
  },
  {
    key: "learning",
    name: "LearningAgent",
    description: "Leitet Empfehlungen aus historischer Performance ab.",
  },
  {
    key: "growth",
    name: "GrowthAgent",
    description: "Beste Posting-Zeiten, Hashtags und Formate aus echten Analytics — keine Automatisierung.",
  },
  {
    key: "message",
    name: "MessageAgent",
    description: "Entwirft KI-Antworten auf Nachrichten/Kommentare zur manuellen Freigabe.",
  },
  {
    key: "website-social",
    name: "WebsiteSocialAgent",
    description: "Erzeugt plattformgerechte Social-Media-Beiträge aus den Inhalten einer Website.",
  },
  {
    key: "seo",
    name: "SeoAgent",
    description: "Analysiert SEO, Technik, Performance und Social-Vorschau einer URL mit priorisierten Maßnahmen.",
  },
  {
    key: "inbox",
    name: "InboxAgent",
    description: "Sortiert Kundennachrichten aller Plattformen nach Dringlichkeit und erstellt Antwortentwürfe.",
  },
  {
    key: "brand-strategy",
    name: "BrandStrategyAgent",
    description: "Leitet Positionierung, Tonalität und Kernbotschaften aus Brand DNA und Thema ab.",
  },
  {
    key: "persona",
    name: "PersonaAgent",
    description: "Beschreibt Zielgruppen-Personas mit Bedürfnissen, Einwänden und Kanälen.",
  },
  {
    key: "competitor",
    name: "CompetitorAgent",
    description: "Fasst Wettbewerber-Ansätze und Lücken für ein Thema zusammen.",
  },
  {
    key: "campaign-planner",
    name: "CampaignPlannerAgent",
    description: "Plant Kampagnenziele und einen Wochenplan über Kanäle.",
  },
  {
    key: "blog",
    name: "BlogAgent",
    description: "Schreibt Blog-Artikel-Entwürfe mit Gliederung aus einem Thema.",
  },
  {
    key: "newsletter",
    name: "NewsletterAgent",
    description: "Entwirft Newsletter und E-Mail-Flows.",
  },
  {
    key: "graphic",
    name: "GraphicAgent",
    description: "Entwirft Grafik-Konzepte für Posts und Karussells.",
  },
  {
    key: "ad-copy",
    name: "AdCopyAgent",
    description: "Erstellt Anzeigentexte in mehreren Varianten.",
  },
  {
    key: "ad-targeting",
    name: "AdTargetingAgent",
    description: "Schlägt Zielgruppen-Targeting und Tagesbudget für Anzeigen vor.",
  },
  {
    key: "keyword",
    name: "KeywordAgent",
    description: "Findet Keyword-Cluster und Suchintentionen.",
  },
  {
    key: "backlink-pr",
    name: "BacklinkPrAgent",
    description: "Sammelt PR- und Backlink-Ansätze als Outreach-Liste.",
  },
  {
    key: "brand-voice-check",
    name: "BrandVoiceCheckAgent",
    description: "Prüft Texte gegen Tonalität und Regeln der Brand DNA.",
  },
  {
    key: "fact-check",
    name: "FactCheckAgent",
    description: "Markiert prüfbare Aussagen, Zahlen und rechtlich heikle Formulierungen.",
  },
  {
    key: "repurpose",
    name: "RepurposeAgent",
    description: "Verwandelt einen Inhalt in mehrere Plattform-Formate.",
  },
  {
    key: "calendar",
    name: "CalendarAgent",
    description: "Verteilt Inhalte auf Posting-Termine.",
  },
  {
    key: "ab-test",
    name: "AbTestAgent",
    description: "Plant A/B-Tests für Hooks, Titel und Anzeigen.",
  },
  {
    key: "weekly-report",
    name: "WeeklyReportAgent",
    description: "Fasst die Woche als Bericht mit nächsten Schritten zusammen.",
  },
];

export function getAgentDefinition(key: AgentKey): AgentDefinition {
  const def = AGENTS.find((a) => a.key === key);
  if (!def) throw new Error(`Unbekannter Agent: ${key}`);
  return def;
}
