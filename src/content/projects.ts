import { site } from "./site";
import type { Collection } from "./types";

export const projects: Collection = {
  path: "/projects",
  title: "Projects",
  intro: "Things I've built.",
  description:
    "Software projects by Somesh Kumar: small apps and tools, what each one does and why I built it.",
  allLabel: "All projects",
  items: [
    {
      slug: "tiffin",
      title: "Tiffin",
      label: "Nov 2026",
      summary: "Plans a week of lunches, then quietly forgives you for Thursday.",
      image: "/images/projects/tiffin.jpg",
      imageAlt: "A cut red onion, peppercorns and vegetables on a chopping board.",
      body: [
        "Tiffin picks five lunches on Sunday and turns them into one shopping list.",
        "If you skip a day, it moves the meal along and doesn't mention it.",
      ],
      link: { text: "See it on GitHub", href: site.links.GitHub },
    },
    {
      slug: "kettle",
      title: "Kettle",
      label: "Sep 2026",
      summary: "A menu bar timer for people who forget their tea.",
      image: "/images/projects/kettle.jpg",
      imageAlt: "A glass teapot of green tea beside yellow flowers.",
      body: [
        "I make about four cups of tea a day and drink perhaps two of them. The other two go cold next to a terminal.",
        "Kettle lives in the menu bar. One click starts it, and the little cup fills up while you work.",
      ],
      link: { text: "See it on GitHub", href: site.links.GitHub },
    },
    {
      slug: "postbox",
      title: "Postbox",
      label: "Jul 2026",
      summary: "Share a file with a link. No account, no confetti.",
      image: "/images/projects/postbox.jpg",
      imageAlt: "A closed laptop on a white desk beside a book and a small calendar.",
      body: [
        "Drop a file in and get a link back. The link stops working after a week.",
        "There is nothing to sign up for and nothing to install.",
      ],
      link: { text: "See it on GitHub", href: site.links.GitHub },
    },
    {
      slug: "shelfie",
      title: "Shelfie",
      label: "Apr 2026",
      summary: "Photograph a bookshelf, get a reading list back.",
      image: "/images/projects/shelfie.jpg",
      imageAlt: "An old book lying open on a table.",
      body: [
        "Point your phone at a shelf and Shelfie reads the spines.",
        "It is very good with paperbacks and hopeless with anything in gold foil.",
      ],
      link: { text: "See it on GitHub", href: site.links.GitHub },
    },
    {
      slug: "nightlight",
      title: "Nightlight",
      label: "Feb 2026",
      summary: "Watches the home server and tells me when it sulks.",
      image: "/images/projects/nightlight.jpg",
      imageAlt: "A person standing on a hill at sunset, seen in silhouette.",
      body: [
        "Nightlight checks the server in my cupboard every minute and sends one message if something stops.",
        "One message, not forty. That was the whole point of writing it.",
      ],
      link: { text: "See it on GitHub", href: site.links.GitHub },
    },
    {
      slug: "slowcoach",
      title: "Slowcoach",
      label: "Nov 2025",
      summary: "Train times for people who are already late.",
      image: "/images/projects/slowcoach.jpg",
      imageAlt: "The face of an alarm clock, close up.",
      body: [
        "Slowcoach knows how long it takes me to walk to the station, and only shows the trains I can still catch.",
        "Some mornings the list is short.",
      ],
      link: { text: "See it on GitHub", href: site.links.GitHub },
    },
  ],
};
