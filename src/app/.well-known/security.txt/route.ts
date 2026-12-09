import { site } from "@/lib/site";

export function GET() {
  const body = [
    `Contact: mailto:${site.securityEmail}`,
    "Expires: 2027-12-08T00:00:00.000Z",
    "Preferred-Languages: en",
    `Canonical: ${site.url}/.well-known/security.txt`,
    `Policy: ${site.url}/security`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
