import { getMoviePicture } from "@/models/movies";

// Made the first time someone asks for it and kept after that. Jellyfin is too
// slow with pictures to make them all during the build.
export const dynamic = "force-static";

export function generateStaticParams() {
  return [];
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/now/movies/[slug]/picture">,
) {
  const { slug } = await params;
  const picture = await getMoviePicture(slug);
  if (!picture) return new Response(null, { status: 404 });
  return new Response(picture, { headers: { "Content-Type": "image/webp" } });
}
