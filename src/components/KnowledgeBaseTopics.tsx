import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  HelpCircle,
  Layers,
  MessageCircle,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { KNOWLEDGE_TOPIC_ORDER, KNOWLEDGE_TOPIC_PATH, type KnowledgeTopicId } from "~/data/knowledge-base";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";
import type { KnowledgeBasePageMessages } from "~/messages/ui";

const TOPIC_ICONS: Record<KnowledgeTopicId, LucideIcon> = {
  blog: BookOpen,
  caseStudies: Layers,
  glossary: HelpCircle,
  services: Briefcase,
  pricing: Wallet,
  shopPricing: ShoppingBag,
  contact: MessageCircle,
};

type Props = {
  locale: AppLocale;
  copy: KnowledgeBasePageMessages;
};

export function KnowledgeBaseTopics({ locale, copy }: Props) {
  return (
    <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {KNOWLEDGE_TOPIC_ORDER.map((id) => {
        const Icon = TOPIC_ICONS[id];
        const topic = copy.topics[id];
        const path = KNOWLEDGE_TOPIC_PATH[id];
        const href = withLocale(locale, path);
        return (
          <li key={id} className="min-w-0">
            <Link
              href={href}
              className="wp-card group flex h-full flex-col p-5 text-inherit no-underline transition-shadow hover:shadow-md sm:p-6"
              style={{ color: "inherit", boxShadow: "var(--shadow-sm)" }}
            >
              <div
                className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--gold-soft)] text-[var(--charcoal)] transition-colors group-hover:border-[var(--gold)]"
                aria-hidden
              >
                <Icon size={22} strokeWidth={2} />
              </div>
              <h3
                className="text-lg font-extrabold text-[var(--charcoal)]"
                style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
              >
                {topic.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--slate)]">{topic.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--gold)]">
                {copy.topicCta}
                <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
