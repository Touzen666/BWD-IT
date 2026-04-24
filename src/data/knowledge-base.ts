/** Kolejność kart na stronie „Baza wiedzy”. Ścieżki bez prefiksu locale. */
export const KNOWLEDGE_TOPIC_ORDER = [
  "blog",
  "caseStudies",
  "glossary",
  "services",
  "pricing",
  "shopPricing",
  "contact",
] as const;

export type KnowledgeTopicId = (typeof KNOWLEDGE_TOPIC_ORDER)[number];

export const KNOWLEDGE_TOPIC_PATH: Record<KnowledgeTopicId, string> = {
  blog: "/blog",
  caseStudies: "/case-studies",
  glossary: "/co-to-jest",
  services: "/uslugi",
  pricing: "/cennik",
  shopPricing: "/cennik/sklep",
  contact: "/kontakt",
};
