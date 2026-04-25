import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NewsItem } from "~/data/content";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

type Props = {
  item: NewsItem;
  locale: AppLocale;
  readMoreLabel: string;
  categoryLabel?: string;
  layout: "featured" | "default";
};

export function BlogPostCard({ item, locale, readMoreLabel, categoryLabel, layout }: Props) {
  const href = withLocale(locale, `/blog/${item.id}`);

  if (layout === "featured") {
    return (
      <Link
        href={href}
        className="wp-card group flex h-full flex-col overflow-hidden text-[var(--charcoal)] no-underline transition-shadow hover:shadow-lg"
        style={{ boxShadow: "var(--shadow-sm)" }}
      >
        <div className="relative aspect-[16/10] min-h-[11rem] w-full shrink-0">
          <Image src={item.image_url} alt="" fill className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 33vw" />
        </div>
        <article className="flex flex-1 flex-col p-5 sm:p-6">
          {categoryLabel ? (
            <span className="mb-2 inline-block w-fit rounded-full bg-[var(--gold-soft)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[var(--charcoal)]">
              {categoryLabel}
            </span>
          ) : null}
          <time dateTime={item.date} className="wp-meta">
            {item.date}
          </time>
          <h2
            className="mt-1 text-lg font-bold leading-snug text-[var(--charcoal)] sm:text-xl"
            style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
          >
            {item.title}
          </h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--slate)]">{item.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--gold)]">
            {readMoreLabel}
            <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </article>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="wp-card group flex flex-col overflow-hidden text-inherit no-underline transition-shadow hover:shadow-md md:flex-row"
      style={{ color: "inherit", boxShadow: "var(--shadow-sm)" }}
    >
      <div className="relative aspect-[16/10] min-h-[10rem] w-full shrink-0 overflow-hidden md:min-h-0 md:w-64">
        <Image src={item.image_url} alt="" fill className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 256px" />
      </div>
      <article className="flex min-w-0 flex-1 flex-col p-5 sm:p-6 md:py-6 md:pr-7">
        <div className="flex flex-wrap items-center gap-2">
          {categoryLabel ? (
            <span className="rounded-full bg-[var(--gold-soft)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[var(--charcoal)]">{categoryLabel}</span>
          ) : null}
          <time dateTime={item.date} className="wp-meta">
            {item.date}
          </time>
        </div>
        <h2
          className="mt-2 text-lg font-bold text-[var(--charcoal)] sm:text-xl"
          style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
        >
          {item.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--slate)] sm:text-[0.9375rem]">{item.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--gold)]">
          {readMoreLabel}
          <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </article>
    </Link>
  );
}
