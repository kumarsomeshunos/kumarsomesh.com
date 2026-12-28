import { site } from "@/models/site";
import type { Item, SectionInfo } from "@/models/types";

const absolute = (path: string) => new URL(path, site.url).href;

const author = {
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.jobTitle,
  sameAs: site.socialLinks.map(({ href }) => href),
};

export const person = {
  "@context": "https://schema.org",
  "@graph": [
    author,
    { "@type": "WebSite", name: site.name, url: site.url },
  ],
};

export function breadcrumbs(section: SectionInfo, item: Item) {
  const trail = [
    { name: "Home", path: "/" },
    { name: section.title, path: section.path },
    { name: item.title, path: item.path },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absolute(path),
    })),
  };
}

export function blogPosting(post: Item) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    image: absolute(post.image.src),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: absolute(post.path),
    author,
  };
}
