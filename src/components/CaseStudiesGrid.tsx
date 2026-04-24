import Image from "next/image";
import { CASE_STUDIES, CASE_STUDIES_PAGE, type CaseStudyProjectType } from "~/data/case-studies";

const TYPE_BADGE: Record<CaseStudyProjectType, { bg: string; color: string }> = {
  "Aplikacja internetowa": { bg: "rgba(124, 92, 219, 0.18)", color: "#5b4bb0" },
  "E-commerce": { bg: "rgba(240, 165, 0, 0.2)", color: "var(--gold-hover)" },
  "Strona internetowa": { bg: "rgba(15, 31, 46, 0.08)", color: "var(--navy-soft)" },
};

export function CaseStudiesGrid() {
  const L = CASE_STUDIES_PAGE.labels;

  return (
    <ul
      className="m-0 grid list-none grid-cols-1 gap-7 p-0 sm:grid-cols-2 xl:grid-cols-3"
      style={{ marginTop: "2.75rem" }}
    >
      {CASE_STUDIES.map((cs) => {
        const badge = TYPE_BADGE[cs.type];
        return (
          <li key={cs.id}>
            <article
              className="wp-card h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg"
              style={{ display: "flex", flexDirection: "column", padding: 0 }}
            >
              <div className="relative aspect-[16/10] w-full shrink-0 bg-[var(--offwhite-warm)]">
                <Image src={cs.image_url} alt="" fill className="object-cover" sizes="(max-width:640px) 100vw, (max-width:1280px) 50vw, 33vw" />
                <span
                  className="absolute left-3 top-3 rounded-full px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-wide"
                  style={{
                    background: badge.bg,
                    color: badge.color,
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                  }}
                >
                  {cs.type}
                </span>
              </div>
              <div className="flex grow flex-col p-5 sm:p-6">
                <h2
                  className="text-lg font-bold leading-snug text-[var(--charcoal)] sm:text-xl"
                  style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
                >
                  {cs.title}
                </h2>
                <p className="mt-2 grow text-[0.875rem] leading-relaxed text-[var(--slate)] sm:text-[0.9375rem]">{cs.teaser}</p>
                <dl
                  className="mt-5 grid gap-3 border-t pt-4 text-[0.8125rem]"
                  style={{ borderColor: "var(--border)", color: "var(--charcoal-soft)" }}
                >
                  <div>
                    <dt className="font-bold text-[var(--navy)]">{L.scope}</dt>
                    <dd className="m-0 mt-0.5">{cs.scope}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[var(--navy)]">{L.tech}</dt>
                    <dd className="m-0 mt-0.5">{cs.tech}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[var(--navy)]">{L.industry}</dt>
                    <dd className="m-0 mt-0.5">{cs.industry}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[var(--navy)]">{L.period}</dt>
                    <dd className="m-0 mt-0.5">{cs.period}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
