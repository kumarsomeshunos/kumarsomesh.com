import { hidden } from "@/models/hidden";
import { site } from "@/models/site";

export const dynamic = "force-static";

/** Next.js can write this file by itself, but not with a note for whoever reads it. */
export function GET() {
  const note = hidden.robots.map((line) => `# ${line}`.trim());
  const rules = ["User-Agent: *", "Allow: /", "", `Sitemap: ${site.url}/sitemap.xml`];
  return new Response([...note, "", ...rules, ""].join("\n"));
}
