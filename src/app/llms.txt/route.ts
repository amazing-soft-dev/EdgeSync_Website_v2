import { site } from "@/lib/site";

export function GET() {
  const body = `# EdgeSync

${site.description}

EdgeSync is pre-release. No government endorsement or certification is claimed.

- Home: ${site.url}/
- How it works: ${site.url}/how-it-works
- Solutions: ${site.url}/solutions
- Design partners: ${site.url}/design-partners
- Security: ${site.url}/security
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
