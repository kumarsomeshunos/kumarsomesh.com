import { getMoviePoster } from "@/models/movies";

// Made the first time someone asks for it and kept after that. Jellyfin is too
// slow with posters to make them all during the build.
export const dynamic = "force-static";

export function generateStaticParams() {
  return [];
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/now/movies/[slug]/poster">,
) {
  const { slug } = await params;
  const poster = await getMoviePoster(slug);
  if (!poster) return new Response(null, { status: 404 });
  return new Response(poster, { headers: { "Content-Type": "image/webp" } });
}
