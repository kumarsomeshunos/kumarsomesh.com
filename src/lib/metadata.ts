import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Collection, Item } from "@/content/types";

type Page = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
};

function build({ title, description, path, image }: Page): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      images: image ?? site.shareImage,
    },
    twitter: { card: "summary_large_image" },
  };
}

const homeTitle = `${site.name}, ${site.jobTitle}`;

export const homeMetadata: Metadata = {
  ...build({ title: homeTitle, description: site.description, path: "/" }),
  title: { absolute: homeTitle },
};

export function pageMetadata(page: Omit<Collection, "items">): Metadata {
  return build(page);
}

export function itemMetadata(collection: Collection, item: Item): Metadata {
  return build({
    title: item.title,
    description: item.summary,
    path: `${collection.path}/${item.slug}`,
    image: { url: item.image, width: 960, height: 600, alt: item.imageAlt },
  });
}
