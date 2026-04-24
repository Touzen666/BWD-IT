import nodemailer from "nodemailer";
import type { ContactSubjectKey } from "~/lib/schemas";

const SUBJECT_LABELS: Record<ContactSubjectKey, string> = {
  strona: "Nowa strona WWW",
  sklep: "Sklep internetowy",
  aplikacja: "Aplikacja webowa",
  utrzymanie: "Utrzymanie / SLA",
  inne: "Inne zapytanie",
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Docelowy adres powiadomień z formularza (Brevo dostarcza na tę skrzynkę). */
export function getContactInboxEmail(): string {
  const raw = (process.env.CONTACT_INBOX_EMAIL || "bartosz.wilk.tca@gmail.com").trim();
  return raw;
}

export async function sendContactFormEmail(input: {
  name: string;
  email: string;
  phone: string;
  message: string;
  subject: ContactSubjectKey;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const host = (process.env.SMTP_HOST || "").trim();
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASSWORD || "").trim();
  if (!host || !user || !pass) {
    console.error("[contact-mail] Brak SMTP_HOST / SMTP_USER / SMTP_PASSWORD");
    return { ok: false, error: "Serwer e-mail nie jest skonfigurowany." };
  }

  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const fromAddress = (process.env.EMAIL_FROM_ADDRESS || user).trim();
  const fromName = (process.env.EMAIL_FROM_NAME || "BARTOSZ WILK DEVELOPMENT").trim();
  const to = getContactInboxEmail();
  const topic = SUBJECT_LABELS[input.subject];
  const mailSubject = `[Kontakt WWW] ${topic} — ${input.name}`;

  const isBrevo = host.toLowerCase().includes("brevo");
  const usePlainFrom = isBrevo && fromAddress.toLowerCase() === user.toLowerCase();
  const fromHeader = usePlainFrom ? fromAddress : `"${fromName}" <${fromAddress}>`;

  const text = [
    `Temat: ${topic}`,
    `Imię i nazwisko: ${input.name}`,
    `E-mail: ${input.email}`,
    `Telefon: ${input.phone}`,
    "",
    input.message,
  ].join("\n");

  const html = `
    <p><strong>Temat:</strong> ${escapeHtml(topic)}</p>
    <p><strong>Imię i nazwisko:</strong> ${escapeHtml(input.name)}</p>
    <p><strong>E-mail:</strong> ${escapeHtml(input.email)}</p>
    <p><strong>Telefon:</strong> ${escapeHtml(input.phone)}</p>
    <hr />
    <pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(input.message)}</pre>
  `.trim();

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      auth: { user, pass: pass },
    });

    await transporter.sendMail({
      from: fromHeader,
      to,
      replyTo: input.email,
      subject: mailSubject,
      text,
      html,
    });

    console.log("[contact-mail] Wysłano powiadomienie do:", to);
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Błąd SMTP";
    console.error("[contact-mail]", msg, e);
    return { ok: false, error: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń." };
  }
}
