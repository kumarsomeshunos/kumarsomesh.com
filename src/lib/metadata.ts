import type { Metadata } from "next";
import type { Item } from "@/content/types";

export function pageMetadata(page: { title: string; intro: string }): Metadata {
  return { title: page.title, description: page.intro };
}

export function itemMetadata(item: Item): Metadata {
  return { title: item.title, description: item.summary };
}
