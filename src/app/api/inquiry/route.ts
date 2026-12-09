import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const hits = new Map<string, { count: number; started: number }>();

function limited(ip: string) {
  const now = Date.now();
  const row = hits.get(ip);
  if (!row || now - row.started > 60_000) {
    hits.set(ip, { count: 1, started: now });
    return false;
  }
  row.count += 1;
  return row.count > 5;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, string> | null;
  if (!body) return NextResponse.json({ error: "The form could not be read." }, { status: 400 });
  if (body.company_website) return NextResponse.json({ ok: true });
  if (body.consent !== "on" && body.consent !== "true") {
    return NextResponse.json({ error: "Consent is required." }, { status: 400 });
  }

  const email = String(body.email ?? "");
  const name = String(body.name ?? "").slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name) {
    return NextResponse.json({ error: "Name and a work email are required." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY || !site.contactTo) {
    return NextResponse.json(
      { error: "Email is not configured. Set RESEND_API_KEY and CONTACT_TO." },
      { status: 503 },
    );
  }

  const kind = body.kind === "design-partner" ? "Design partner" : "Contact";
  const lines = [
    `Kind: ${kind}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Organization: ${String(body.organization ?? "").slice(0, 200)}`,
    `Role: ${String(body.role ?? "").slice(0, 200)}`,
    `Environment: ${String(body.environment ?? "").slice(0, 200)}`,
    "",
    String(body.description ?? body.message ?? "").slice(0, 2000),
  ];

  const resend = new Resend(process.env.RESEND_API_KEY);
  const sent = await resend.emails.send({
    from: site.mailFrom,
    to: site.contactTo,
    replyTo: email,
    subject: `EdgeSync ${kind}: ${name}`,
    text: lines.join("\n"),
  });

  if (sent.error) {
    return NextResponse.json({ error: "The message could not be sent." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
