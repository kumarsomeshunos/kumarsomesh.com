import { notFound } from "next/navigation";
import { blogs } from "@/content/blogs";
import { now } from "@/content/now";
import { projects } from "@/content/projects";
import type { Collection, Item, Now, NowKind } from "@/content/types";
import { videos } from "@/content/videos";

// The only file that knows where the content comes from. Pages wait for these
// functions, so a real data source can replace the dummy files here.

const collections = { projects, videos, blogs };

export type CollectionName = keyof typeof collections;

export async function getCollection(name: CollectionName): Promise<Collection> {
  return collections[name];
}

export async function getNow(): Promise<Now> {
  return now;
}

export async function getNowKind(slug: string): Promise<NowKind> {
  return now.kinds.find((kind) => kind.slug === slug) ?? notFound();
}

export function findItem(collection: Collection, slug: string): Item {
  return collection.items.find((item) => item.slug === slug) ?? notFound();
}
