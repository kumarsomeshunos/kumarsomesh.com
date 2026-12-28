import { site } from "./site";
import type { Collection } from "./types";

export const projects: Collection = {
  path: "/projects",
  title: "Projects",
  intro: "Things I've built.",
  allLabel: "All projects",
  items: [
    {
      slug: "tiffin",
      title: "Tiffin",
      label: "Nov 2026",
      summary: "Plans a week of lunches, then quietly forgives you for Thursday.",
      image: "/images/projects/tiffin.jpg",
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
      body: [
        "Slowcoach knows how long it takes me to walk to the station, and only shows the trains I can still catch.",
        "Some mornings the list is short.",
      ],
      link: { text: "See it on GitHub", href: site.links.GitHub },
    },
  ],
};
