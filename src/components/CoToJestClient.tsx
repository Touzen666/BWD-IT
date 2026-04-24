"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "~/components/LocaleProvider";
import { GLOSSARY_ENTRIES, type GlossaryEntry } from "~/data/slownik-pojec";
import { glossaryLetterBucket } from "~/lib/glossary-letter";
import { withLocale } from "~/lib/locale-path";

function filterEntries(entries: GlossaryEntry[], query: string, letter: string | null) {
  let list = entries;
  if (letter) {
    list = list.filter((e) => glossaryLetterBucket(e.term) === letter);
  }
  const q = query.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (e) => e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q),
    );
  }
  return list;
}

export function CoToJestClient() {
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState<string | null>(null);

  const alphabet = useMemo(() => {
    const set = new Set<string>();
    for (const e of GLOSSARY_ENTRIES) {
      const b = glossaryLetterBucket(e.term);
      if (b !== "INNE") set.add(b);
    }
    return [...set].sort((a, b) => a.localeCompare(b, "pl"));
  }, []);

  const hasInne = useMemo(
    () => GLOSSARY_ENTRIES.some((e) => glossaryLetterBucket(e.term) === "INNE"),
    [],
  );

  const filtered = useMemo(
    () => filterEntries(GLOSSARY_ENTRIES, query, letter),
    [query, letter],
  );

  const clearFilters = () => {
    setQuery("");
    setLetter(null);
  };

  const pillBase =
    "inline-flex min-h-[2.25rem] min-w-[2.25rem] items-center justify-center rounded-[var(--radius-md)] border px-2.5 text-sm font-semibold transition-[background,color,border-color] duration-[var(--transition)]";

  return (
    <div>
      <div
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        style={{ marginBottom: "1.75rem" }}
      >
        <div className="min-w-0 flex-1">
          <label htmlFor="co-to-jest-search" className="sr-only">
            Szukaj w słowniku
          </label>
          <span
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--slate)" }}
          >
            Szukaj pojęcia
          </span>
          <input
            id="co-to-jest-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="np. Next.js, SEO, hosting…"
            autoComplete="off"
            className="w-full max-w-md border px-4 py-2.5 text-[0.9375rem] outline-none transition-[border-color,box-shadow] focus:ring-2 focus:ring-[var(--gold)]/25"
            style={{
              borderRadius: "var(--radius-lg)",
              borderColor: "var(--border)",
              background: "var(--white)",
              color: "var(--charcoal)",
            }}
          />
        </div>
        {(query || letter) && (
          <button
            type="button"
            onClick={clearFilters}
            className="shrink-0 self-start text-sm font-semibold underline decoration-[var(--gold)]/40 underline-offset-2 sm:self-auto"
            style={{ color: "var(--navy-soft)" }}
          >
            Wyczyść filtrowanie
          </button>
        )}
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <p
          className="mb-2 text-xs font-bold uppercase tracking-wider"
          style={{ color: "var(--slate)" }}
        >
          Litera
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setLetter(null)}
            className={pillBase}
            style={{
              borderColor: letter === null ? "var(--gold)" : "var(--border)",
              background: letter === null ? "var(--gold-muted)" : "var(--white)",
              color: letter === null ? "var(--navy)" : "var(--charcoal-soft)",
            }}
          >
            Wszystkie
          </button>
          {alphabet.map((L) => (
            <button
              key={L}
              type="button"
              onClick={() => setLetter((prev) => (prev === L ? null : L))}
              className={pillBase}
              style={{
                borderColor: letter === L ? "var(--gold)" : "var(--border)",
                background: letter === L ? "var(--gold-muted)" : "var(--white)",
                color: letter === L ? "var(--navy)" : "var(--charcoal-soft)",
              }}
              aria-pressed={letter === L}
            >
              {L}
            </button>
          ))}
          {hasInne && (
            <button
              type="button"
              onClick={() => setLetter((prev) => (prev === "INNE" ? null : "INNE"))}
              className={pillBase}
              style={{
                borderColor: letter === "INNE" ? "var(--gold)" : "var(--border)",
                background: letter === "INNE" ? "var(--gold-muted)" : "var(--white)",
                color: letter === "INNE" ? "var(--navy)" : "var(--charcoal-soft)",
              }}
              aria-pressed={letter === "INNE"}
            >
              Inne
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: "var(--slate)", padding: "2rem 0" }}>
          Brak pojęć dla wybranych filtrów. Zmień literę albo skróć wyszukiwanie.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
          {filtered.map((e) => (
            <li key={e.id}>
              <article
                id={e.id}
                className="wp-card scroll-mt-28"
                style={{ padding: "1.25rem 1.35rem" }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "var(--charcoal)",
                    margin: 0,
                  }}
                >
                  {e.term}
                </h2>
                <p style={{ margin: "0.5rem 0 0", color: "var(--slate)", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                  {e.definition}
                </p>
              </article>
            </li>
          ))}
        </ul>
      )}

      <aside
        className="wp-card mt-10"
        style={{
          padding: "1.5rem 1.5rem",
          background: "linear-gradient(135deg, var(--navy-soft) 0%, var(--navy) 100%)",
          color: "var(--white)",
          border: "none",
        }}
      >
        <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.65, color: "rgba(255,255,255,0.88)" }}>
          Nie znalazłeś pojęcia albo chcesz omówić wdrożenie w kontekście swojego projektu?{" "}
          <Link
            href={withLocale(locale, "/kontakt")}
            className="font-semibold underline decoration-[var(--gold)]/50 underline-offset-2 hover:text-[var(--gold)]"
          >
            Napisz lub zadzwoń
          </Link>
          .
        </p>
      </aside>
    </div>
  );
}
