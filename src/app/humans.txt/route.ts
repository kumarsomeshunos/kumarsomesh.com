import { hidden } from "@/models/hidden";

export const dynamic = "force-static";

export function GET() {
  return new Response(`${hidden.humans.join("\n")}\n`);
}
