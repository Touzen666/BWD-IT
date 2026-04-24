"use client";

import { useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { useLocale } from "~/components/LocaleProvider";
import { withLocale } from "~/lib/locale-path";
import {
  SKLEP_CENNIK_ADDONS,
  SKLEP_CENNIK_ROWS,
  SKLEP_CENNIK_TIERS,
  SKLEP_CENNIK_VAT_RATE,
  type SklepTierId,
} from "~/data/sklep-cennik";
import { contactSchema, type ContactInput } from "~/lib/schemas";
import { SITE_NAME } from "~/lib/seo";

function formatPln(n: number) {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(n);
}

function cellIcon(v: string) {
  const t = v.trim().toLowerCase();
  if (t === "tak") {
    return (
      <span className="inline-flex justify-center" aria-label="Tak">
        <Check className="text-emerald-600" size={20} strokeWidth={2.5} aria-hidden />
      </span>
    );
  }
  if (t === "nie") {
    return (
      <span className="inline-flex justify-center text-slate-400" aria-label="Nie">
        <X size={20} strokeWidth={2} aria-hidden />
      </span>
    );
  }
  return <span className="text-sm text-[var(--charcoal-soft)]">{v}</span>;
}

function cellValue(tierId: SklepTierId, row: (typeof SKLEP_CENNIK_ROWS)[number]): string {
  if (tierId === "standard") return row.standard;
  if (tierId === "biznes") return row.biznes;
  return row.premium;
}

export function SklepCennikClient() {
  const locale = useLocale();
  const [showBrutto, setShowBrutto] = useState(false);
  const [pkg, setPkg] = useState<SklepTierId>("biznes");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [human, setHuman] = useState(false);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput | "consent" | "human", string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const prices = useMemo(() => {
    const mult = showBrutto ? 1 + SKLEP_CENNIK_VAT_RATE : 1;
    return Object.fromEntries(SKLEP_CENNIK_TIERS.map((t) => [t.id, Math.round(t.priceNet * mult)])) as Record<SklepTierId, number>;
  }, [showBrutto]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) return;
    if (!consent) {
      setErrors({ consent: "Wymagana zgoda na przetwarzanie danych." });
      return;
    }
    if (!human) {
      setErrors({ human: "Potwierdź, że jesteś człowiekiem." });
      return;
    }
    const tierLabel = SKLEP_CENNIK_TIERS.find((t) => t.id === pkg)?.name ?? pkg;
    const payload: ContactInput = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: "sklep",
      message: [
        `Zapytanie z cennika sklepu internetowego (${SITE_NAME}).`,
        `Pakiet: ${tierLabel}.`,
        `Ceny w formularzu: ${showBrutto ? "brutto (VAT 23%)" : "netto"}.`,
        "",
        notes.trim() || "Brak dodatkowych uwag.",
      ].join("\n"),
    };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const next: Partial<Record<keyof ContactInput | "consent" | "human", string>> = {};
      Object.entries(parsed.error.flatten().fieldErrors).forEach(([k, v]) => {
        if (v?.[0]) next[k as keyof ContactInput] = v[0];
      });
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setNotes("");
      setConsent(false);
      setHuman(false);
    } catch {
      setStatus("error");
    }
  };

  const inputCls =
    "w-full border border-[var(--border)] bg-[var(--offwhite)] px-4 py-3 text-[0.9375rem] text-[var(--charcoal)] outline-none transition focus:border-[var(--gold)]";

  return (
    <div id="tabela-pakietow-sklepu" className="space-y-10">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <span className="text-sm font-semibold text-[var(--charcoal-soft)]">Ceny w tabeli:</span>
        <div
          role="group"
          aria-label="Wybór netto lub brutto"
          className="inline-flex rounded-full border border-[var(--border)] bg-[var(--white)] p-1 shadow-sm"
        >
          <button
            type="button"
            onClick={() => setShowBrutto(false)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              !showBrutto ? "bg-[var(--navy)] text-white" : "text-[var(--charcoal-soft)] hover:bg-[var(--offwhite-warm)]"
            }`}
          >
            Netto (bez VAT)
          </button>
          <button
            type="button"
            onClick={() => setShowBrutto(true)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              showBrutto ? "bg-[var(--navy)] text-white" : "text-[var(--charcoal-soft)] hover:bg-[var(--offwhite-warm)]"
            }`}
          >
            Brutto (+23% VAT)
          </button>
        </div>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th
                className="border border-[var(--border)] bg-[var(--offwhite-warm)] p-3 font-bold text-[var(--charcoal)]"
                scope="col"
              >
                Zakres
              </th>
              {SKLEP_CENNIK_TIERS.map((t) => (
                <th
                  key={t.id}
                  scope="col"
                  className={`border p-3 text-center font-bold ${
                    t.recommended
                      ? "border-[var(--navy)] bg-[var(--navy)] text-white shadow-md"
                      : "border-[var(--border)] bg-[var(--offwhite-warm)] text-[var(--charcoal)]"
                  }`}
                >
                  <div className="flex flex-col items-center gap-1">
                    {t.recommended && (
                      <span className="rounded-full bg-[var(--gold)] px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wide text-[var(--navy)]">
                        Polecany
                      </span>
                    )}
                    <span className="text-base">{t.name}</span>
                    <span className="text-[0.75rem] font-normal opacity-90">{t.subtitle}</span>
                    <span className={t.recommended ? "text-[var(--gold)]" : "text-[var(--gold)]"}>
                      {formatPln(prices[t.id])}
                    </span>
                    <span className={`text-[0.7rem] font-normal ${t.recommended ? "text-white/80" : "text-[var(--slate)]"}`}>
                      {showBrutto ? "brutto" : "netto"}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SKLEP_CENNIK_ROWS.map((row) => (
              <tr key={row.label} className="odd:bg-[var(--white)] even:bg-[var(--offwhite)]/80">
                <th
                  scope="row"
                  className="border border-[var(--border)] p-3 text-left font-semibold text-[var(--charcoal)]"
                >
                  {row.label}
                </th>
                {SKLEP_CENNIK_TIERS.map((t) => {
                  const val = cellValue(t.id, row);
                  return (
                    <td
                      key={t.id}
                      className={`border p-3 text-center align-middle ${
                        t.recommended ? "border-[var(--navy)]/30 bg-[rgba(15,31,46,0.04)]" : "border-[var(--border)]"
                      }`}
                    >
                      {cellIcon(val)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section aria-labelledby="sklep-addons-heading" className="rounded-xl border border-[var(--border)] bg-[var(--white)] p-6 shadow-sm">
        <h2
          id="sklep-addons-heading"
          className="text-lg font-bold text-[var(--navy)]"
          style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
        >
          Dodatki do pakietu
        </h2>
        <ul className="mt-4 list-none space-y-3 p-0">
          {SKLEP_CENNIK_ADDONS.map((a) => (
            <li
              key={a.title}
              className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0"
            >
              <span className="font-semibold text-[var(--charcoal)]">{a.title}</span>
              <span className="text-sm font-bold text-[var(--gold)]">{a.priceHint}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sklep-lead-heading" className="rounded-xl border border-[var(--border)] bg-[var(--white)] p-6 shadow-sm">
        <h2
          id="sklep-lead-heading"
          className="text-lg font-bold text-[var(--navy)]"
          style={{ fontFamily: "var(--font-heading, 'Montserrat', sans-serif)" }}
        >
          Wyślij zapytanie o sklep
        </h2>
        <p className="mt-2 text-sm text-[var(--slate)]">
          Odpowiadamy zwykle w ciągu 1 dnia roboczego. Pola oznaczone * są wymagane.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <input type="text" name="website" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-[var(--charcoal-soft)]">
                Imię i nazwisko *
              </label>
              <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-[var(--charcoal-soft)]">
                Telefon *
              </label>
              <input
                className={inputCls}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                inputMode="tel"
                autoComplete="tel"
                placeholder="np. 690 884 961"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-[var(--charcoal-soft)]">
                E-mail *
              </label>
              <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-[var(--charcoal-soft)]">
                Interesujący pakiet
              </label>
              <select className={inputCls} value={pkg} onChange={(e) => setPkg(e.target.value as SklepTierId)}>
                {SKLEP_CENNIK_TIERS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} — {formatPln(showBrutto ? Math.round(t.priceNet * (1 + SKLEP_CENNIK_VAT_RATE)) : t.priceNet)}{" "}
                    {showBrutto ? "brutto" : "netto"}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-[var(--charcoal-soft)]">
                Wiadomość (opcjonalnie)
              </label>
              <textarea className={`${inputCls} min-h-[100px] resize-y`} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Branża, liczba produktów, integracje (kurier, ERP)…" />
              {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-2 text-sm text-[var(--charcoal-soft)]">
            <input type="checkbox" checked={human} onChange={(e) => setHuman(e.target.checked)} className="mt-1" />
            <span>Nie jestem robotem — potwierdzam, że to prawdziwe zapytanie.</span>
          </label>
          {errors.human && <p className="text-sm text-red-600">{errors.human}</p>}

          <label className="flex cursor-pointer items-start gap-2 text-sm text-[var(--charcoal-soft)]">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
            <span>
              Wyrażam zgodę na przetwarzanie danych w celu odpowiedzi na zapytanie — zgodnie z informacją przy formularzu na stronie{" "}
              <a href={withLocale(locale, "/kontakt")} className="font-semibold text-[var(--gold)] underline">
                Kontakt
              </a>
              .
            </span>
          </label>
          {errors.consent && <p className="text-sm text-red-600">{errors.consent}</p>}

          <button
            type="submit"
            disabled={status === "sending"}
            className="wp-btn-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? "Wysyłanie…" : "Wyślij"}
          </button>

          {status === "success" && (
            <p className="text-sm font-semibold text-emerald-700">Dziękujemy — wiadomość została wysłana. Odezwiemy się wkrótce.</p>
          )}
          {status === "error" && (
            <p className="text-sm font-semibold text-red-600">Nie udało się wysłać. Spróbuj ponownie lub napisz na adres e-mail w stopce.</p>
          )}
        </form>
      </section>
    </div>
  );
}
