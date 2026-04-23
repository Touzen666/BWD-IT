import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { canonical } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { NEWS } from "~/data/content";

type Props = { params: { id: string } };

export function generateStaticParams() {
  return NEWS.map((n) => ({ id: n.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = NEWS.find((n) => n.id === params.id);
  if (!item) return { title: "Artykuł" };
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: canonical(`/blog/${item.id}`) },
    openGraph: {
      url: canonical(`/blog/${item.id}`),
      title: item.title,
      description: item.excerpt,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const item = NEWS.find((n) => n.id === params.id);
  if (!item) notFound();

  return (
    <article className="section-white" style={{ paddingBlock: "var(--section-py)" }}>
      <div className="wp-section mx-auto max-w-prose">
        <Breadcrumbs
          items={[
            { label: "Strona główna", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: item.title, href: `/blog/${item.id}` },
          ]}
        />
        <header>
          <time dateTime={item.date} className="wp-meta">
            {item.date}
          </time>
          <h1 style={{ marginTop: "0.75rem" }}>{item.title}</h1>
        </header>
        <div style={{ position: "relative", aspectRatio: "16/9", marginTop: "1.75rem", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
          <Image src={item.image_url} alt="" fill className="object-cover" priority sizes="(max-width:768px) 100vw, 65ch" />
        </div>
        <div style={{ marginTop: "2rem", fontSize: "1.0625rem", lineHeight: 1.78, color: "var(--charcoal-soft)" }}>
          {item.body.split("\n").map((para, i) => (
            <p key={i} style={{ marginBottom: "1rem" }}>
              {para}
            </p>
          ))}
        </div>
        <p style={{ marginTop: "2.5rem" }}>
          <Link href="/blog" className="wp-btn-secondary">
            ← Wróć do bloga
          </Link>
        </p>
      </div>
    </article>
  );
}
