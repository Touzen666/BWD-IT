"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_SECTION, type Project } from "~/data/content";
import { useLocale } from "~/components/LocaleProvider";
import { withLocale } from "~/lib/locale-path";

type Props = { projects: Project[] };

const OFFSETS = [-2, -1, 0, 1, 2] as const;

function wrapIndex(i: number, n: number): number {
  return ((i % n) + n) % n;
}

export function PortfolioGallery({ projects }: Props) {
  const locale = useLocale();
  const n = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = useCallback(() => {
    setActiveIndex((i) => wrapIndex(i - 1, n));
  }, [n]);

  const next = useCallback(() => {
    setActiveIndex((i) => wrapIndex(i + 1, n));
  }, [n]);

  if (n === 0) {
    return <p style={{ textAlign: "center", color: "var(--slate)" }}>Brak realizacji do wyświetlenia.</p>;
  }

  return (
    <div>
      <div style={{ textAlign: "center", maxWidth: "44rem", margin: "0 auto" }}>
        <p className="portfolio-showcase-eyebrow">{PORTFOLIO_SECTION.eyebrow}</p>
        <h2 id="projects-heading" className="portfolio-showcase-title" style={{ marginTop: "0.65rem" }}>
          {PORTFOLIO_SECTION.title}
        </h2>
        <span className="portfolio-showcase-underline" aria-hidden />
        <p style={{ marginTop: "1rem", fontSize: "0.9375rem", color: "var(--charcoal-soft)", lineHeight: 1.65 }}>
          {PORTFOLIO_SECTION.intro}
        </p>
      </div>

      <div style={{ position: "relative", marginTop: "0.5rem" }}>
        <button
          type="button"
          onClick={prev}
          aria-label="Poprzednia realizacja"
          className="hidden sm:flex"
          style={{
            position: "absolute",
            left: "0",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 20,
            width: "2.5rem",
            height: "2.5rem",
            borderRadius: "var(--radius-full)",
            border: "1px solid rgba(240, 165, 0, 0.28)",
            background: "var(--white)",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "var(--navy)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <ChevronLeft size={20} aria-hidden />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Następna realizacja"
          className="hidden sm:flex"
          style={{
            position: "absolute",
            right: "0",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 20,
            width: "2.5rem",
            height: "2.5rem",
            borderRadius: "var(--radius-full)",
            border: "1px solid rgba(240, 165, 0, 0.28)",
            background: "var(--white)",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "var(--navy)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <ChevronRight size={20} aria-hidden />
        </button>

        <div className="portfolio-showcase-stage">
          {OFFSETS.map((off) => {
            const idx = wrapIndex(activeIndex + off, n);
            const project = projects[idx];
            const isCenter = off === 0;
            const dist = Math.abs(off);
            const scale = isCenter ? 1 : dist === 1 ? 0.88 : 0.78;
            const opacity = isCenter ? 1 : dist === 1 ? 0.68 : 0.48;
            const zIdx = isCenter ? 10 : 5 - dist;
            const translateX = off * (isCenter ? 0 : dist === 1 ? -12 : -8);

            return (
              <div
                key={`${off}-${project.id}`}
                className="portfolio-showcase-card-wrap"
                data-slot={String(off)}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale})`,
                  opacity,
                  zIndex: zIdx,
                  marginLeft: off === -2 ? 0 : "-2.25rem",
                }}
              >
                <article
                  className={`portfolio-showcase-card ${isCenter ? "portfolio-showcase-card--center" : ""}`}
                  aria-current={isCenter ? "true" : undefined}
                >
                  <div style={{ position: "relative", aspectRatio: "4 / 5", background: "var(--gold-muted)" }}>
                    <Image
                      src={project.image_url}
                      alt={isCenter ? `Zrzut realizacji: ${project.title}` : ""}
                      fill
                      sizes="(max-width: 640px) 70vw, 300px"
                      className="object-cover"
                      priority={isCenter}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(15,31,46,0.75) 0%, transparent 45%)",
                        pointerEvents: "none",
                      }}
                    />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0.65rem 0.75rem" }}>
                      <p
                        style={{
                          fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                          fontWeight: 700,
                          fontSize: isCenter ? "0.8125rem" : "0.6875rem",
                          color: "var(--white)",
                          lineHeight: 1.3,
                          textShadow: "0 1px 4px rgba(0,0,0,0.35)",
                        }}
                      >
                        {project.title}
                      </p>
                      <p
                        style={{
                          marginTop: "0.2rem",
                          fontSize: "0.65rem",
                          color: "rgba(255,255,255,0.85)",
                          lineHeight: 1.35,
                          display: isCenter ? "-webkit-box" : "none",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {project.description}
                      </p>
                    </div>
                    {isCenter ? (
                      <span
                        style={{
                          position: "absolute",
                          top: "0.5rem",
                          right: "0.5rem",
                          background: "rgba(255,255,255,0.94)",
                          color: "var(--navy)",
                          fontSize: "0.625rem",
                          fontWeight: 700,
                          letterSpacing: "0.04em",
                          padding: "0.2rem 0.5rem",
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        {project.status}
                      </span>
                    ) : null}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div className="portfolio-showcase-dots" role="tablist" aria-label="Wybór realizacji">
          {projects.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`Realizacja ${i + 1} z ${n}`}
              onClick={() => setActiveIndex(i)}
              className={`portfolio-showcase-dot ${i === activeIndex ? "portfolio-showcase-dot--active" : ""}`}
            />
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link href={withLocale(locale, PORTFOLIO_SECTION.ctaHref)} className="portfolio-showcase-cta">
            {PORTFOLIO_SECTION.ctaLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
