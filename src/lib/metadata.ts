import type { Metadata } from "next";
import { site } from "@/models/site";
import type { Item, PageInfo, SectionInfo } from "@/models/types";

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

export function pageMetadata(page: PageInfo): Metadata {
  return build(page);
}

export function itemMetadata(section: SectionInfo, item: Item): Metadata {
  return build({
    title: `${item.title} | ${section.title}`,
    description: item.description ?? item.summary,
    path: item.path,
    image: {
      url: item.image.src,
      width: item.image.width,
      height: item.image.height,
      alt: item.imageAlt,
    },
  });
}
