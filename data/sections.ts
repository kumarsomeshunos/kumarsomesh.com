import type { SectionInfo } from "@/lib/types";

/** Titles and short texts for each section. The items live in folders beside this file. */
export const sections = {
  projects: {
    path: "/projects",
    title: "Projects",
    intro: "Things I've built.",
    description:
      "Software projects by Somesh Kumar: apps, AI tools and websites, what each one does and why I built it.",
    allLabel: "All projects",
  },
  videos: {
    path: "/videos",
    title: "Videos",
    intro: "Talks, builds and system design.",
    description:
      "Videos by Somesh Kumar on system design, building software and how everyday technology works.",
    allLabel: "All videos",
  },
  blogs: {
    path: "/blogs",
    title: "Blogs",
    intro: "Things I've written down.",
    description:
      "Blog posts by Somesh Kumar on software engineering, security, AI tools and side projects.",
    allLabel: "All posts",
  },
} satisfies Record<string, SectionInfo>;

export const nowInfo: SectionInfo = {
  path: "/now",
  title: "Now",
  intro: "What I'm reading, watching, listening to and playing.",
  description:
    "The books, movies, music and games Somesh Kumar is enjoying at the moment.",
  allLabel: "Everything lately",
};

/** The groups inside Now, in the order they appear. */
export const nowKinds = {
  books: {
    path: "/now/books",
    title: "Books",
    singular: "Book",
    intro: "What I'm reading.",
    description:
      "Books Somesh Kumar is reading now or has read recently, with a few notes on each.",
    allLabel: "All books",
  },
  movies: {
    path: "/now/movies",
    title: "Movies",
    singular: "Movie",
    intro: "What I'm watching.",
    description:
      "Movies Somesh Kumar has watched recently, with a few notes on each.",
    allLabel: "All movies",
  },
  music: {
    path: "/now/music",
    title: "Music",
    singular: "Music",
    intro: "What I'm listening to.",
    description:
      "Music Somesh Kumar is listening to at the moment, with a few notes on each album.",
    allLabel: "All music",
  },
  games: {
    path: "/now/games",
    title: "Games",
    singular: "Game",
    intro: "What I'm playing.",
    description:
      "Games Somesh Kumar is playing now or has finished recently, with a few notes on each.",
    allLabel: "All games",
  },
} satisfies Record<string, SectionInfo & { singular: string }>;
