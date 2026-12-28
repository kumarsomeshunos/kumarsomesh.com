import { site } from "@/content/site";
import type { Collection, Item } from "@/content/types";

const absolute = (path: string) => new URL(path, site.url).href;

const author = {
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.jobTitle,
  sameAs: Object.values(site.links),
};

export const person = {
  "@context": "https://schema.org",
  "@graph": [
    author,
    { "@type": "WebSite", name: site.name, url: site.url },
  ],
};

export function breadcrumbs(collection: Collection, item: Item) {
  const trail = [
    { name: "Home", path: "/" },
    { name: collection.title, path: collection.path },
    { name: item.title, path: `${collection.path}/${item.slug}` },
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

export function blogPosting(collection: Collection, post: Item) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    image: absolute(post.image),
    url: absolute(`${collection.path}/${post.slug}`),
    author,
  };
}
