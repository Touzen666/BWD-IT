import { NextResponse } from "next/server";
import { contactSchema } from "~/lib/schemas";
import { sendContactFormEmail } from "~/lib/contact-mail";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe żądanie." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Sprawdź pola formularza.", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const sent = await sendContactFormEmail(parsed.data);
  if (!sent.ok) {
    return NextResponse.json({ error: sent.error }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
