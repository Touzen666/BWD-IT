import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { canonical } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { NEWS } from "~/data/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artykuły BWD IT o Next.js, e-commerce, utrzymaniu stron i procesie wdrożeń.",
  alternates: { canonical: canonical("/blog") },
  openGraph: {
    url: canonical("/blog"),
    title: "Blog | BWD IT",
    description: "Wiedza o tworzeniu stron i aplikacji webowych.",
  },
};

export default function BlogPage() {
  return (
    <div className="section-light" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-content">
        <Breadcrumbs
          items={[
            { label: "Strona główna", href: "/" },
            { label: "Blog", href: "/blog" },
          ]}
        />
        <header style={{ marginBottom: "2.5rem" }}>
          <span className="section-label">Blog</span>
          <h1 style={{ marginTop: "0.5rem" }}>Artykuły i poradniki</h1>
          <p style={{ marginTop: "0.75rem", color: "var(--slate)", maxWidth: "40rem" }}>
            Krótkie materiały dla osób planujących stronę, sklep lub produkt webowy.
          </p>
        </header>

        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.75rem" }}>
          {NEWS.map((item) => (
            <li key={item.id}>
              <Link
                href={`/blog/${item.id}`}
                className="wp-card"
                style={{
                  display: "grid",
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "inherit",
                  gridTemplateColumns: "minmax(0, 1fr)",
                }}
              >
                <article className="md:grid md:grid-cols-[minmax(0,280px)_1fr]">
                  <div style={{ position: "relative", aspectRatio: "16/10", minHeight: "12rem" }}>
                    <Image src={item.image_url} alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 280px" />
                  </div>
                  <div style={{ padding: "1.5rem 1.75rem" }}>
                    <time dateTime={item.date} className="wp-meta">
                      {item.date}
                    </time>
                    <h2
                      style={{
                        fontFamily: "var(--font-heading, 'Montserrat', sans-serif)",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        marginTop: "0.35rem",
                        color: "var(--charcoal)",
                      }}
                    >
                      {item.title}
                    </h2>
                    <p style={{ marginTop: "0.5rem", color: "var(--slate)", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                      {item.excerpt}
                    </p>
                    <span style={{ marginTop: "1rem", display: "inline-block", fontWeight: 700, color: "var(--gold)" }}>
                      Czytaj →
                    </span>
                  </div>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
