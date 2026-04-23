import type { Metadata } from "next";
import Link from "next/link";
import { canonical } from "~/lib/seo";
import { Breadcrumbs } from "~/components/Breadcrumbs";
import { USLUGI } from "~/data/content";

export const metadata: Metadata = {
  title: "Usługi",
  description:
    "BWD IT: strony firmowe, sklepy internetowe, aplikacje webowe, UX/UI, SEO techniczne, integracje API, hosting i utrzymanie.",
  alternates: { canonical: canonical("/uslugi") },
  openGraph: {
    url: canonical("/uslugi"),
    title: "Usługi | BWD IT",
    description: "Pełna lista usług — od projektu po utrzymanie produktu webowego.",
  },
};

export default function UslugiPage() {
  return (
    <div className="wp-section mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs
        items={[
          { label: "Strona główna", href: "/" },
          { label: "Usługi", href: "/uslugi" },
        ]}
      />
      <header>
        <h1 className="text-3xl font-bold text-charcoal">Usługi</h1>
        <p className="mt-2 text-charcoal/80">
          Dobieramy stack i zakres do etapu Twojej firmy: landing, rozbudowany serwis, sklep lub aplikacja z logowaniem.
        </p>
      </header>

      <section className="mt-10" aria-labelledby="lista-uslug">
        <h2 id="lista-uslug" className="sr-only">
          Lista usług
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {USLUGI.map((nazwa) => (
            <li key={nazwa}>
              <span className="block rounded-lg border border-charcoal/10 bg-white px-4 py-3 text-charcoal shadow-sm">
                {nazwa}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="powiazane-heading">
        <h2 id="powiazane-heading" className="mb-4 text-lg font-semibold text-charcoal">
          Następny krok
        </h2>
        <p className="mb-3 text-sm text-charcoal-soft">
          Jeśli nie wiesz, czy zacząć od strony czy od MVP produktu —{" "}
          <Link href="/kontakt" className="text-amber hover:underline">
            napisz kilka zdań o celu
          </Link>
          . Zaproponujemy najprostszy pierwszy krok.
        </p>
      </section>

      <p className="mt-10 text-center">
        <Link href="/kontakt" className="inline-block rounded-lg bg-amber px-6 py-3 font-medium text-white transition hover:bg-amber/90">
          Bezpłatna konsultacja
        </Link>
      </p>
    </div>
  );
}
