export const site = {
  name: "EdgeSync",
  title: "EdgeSync | Offline-First Sync Engine for Edge and DDIL Applications",
  description:
    "EdgeSync is an embeddable, offline-first sync engine for apps on disconnected networks. Local SQLite, durable outbox, declared conflict policies, air-gap ready.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  privacyEmail: process.env.PRIVACY_EMAIL ?? "privacy@example.com",
  securityEmail: process.env.SECURITY_EMAIL ?? "security@example.com",
  contactTo: process.env.CONTACT_TO ?? "",
  mailFrom: process.env.MAIL_FROM ?? "EdgeSync <onboarding@resend.dev>",
};

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/solutions", label: "Solutions" },
  { href: "/docs", label: "Docs" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
] as const;

export const disclaimer =
  "EdgeSync is an independent, pre-release product. No government endorsement, contract award, certification, Authority to Operate or production deployment is claimed. Capabilities are subject to development and validation.";
