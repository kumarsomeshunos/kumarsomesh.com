import { site } from "./site";
import type { Collection } from "./types";

export const videos: Collection = {
  path: "/videos",
  title: "Videos",
  intro: "Talks, builds and system design.",
  description:
    "Videos by Somesh Kumar on system design, building software and how everyday technology works.",
  allLabel: "All videos",
  items: [
    {
      slug: "inside-a-web-request",
      title: "What's actually inside a web request",
      label: "Dec 2026",
      summary: "14 minutes",
      image: "/images/videos/inside-a-web-request.jpg",
      imageAlt: "A typewriter taken apart, with every piece laid out in rows.",
      body: [
        "One request, followed from the address bar to the server and back.",
        "I stop at every step to look at what was sent.",
      ],
      link: { text: "Watch on YouTube", href: site.links.YouTube },
    },
    {
      slug: "message-queue",
      title: "Taking a message queue apart, piece by piece",
      label: "Nov 2026",
      summary: "18 minutes",
      image: "/images/videos/message-queue.jpg",
      imageAlt: "The parts of a dismantled gadget laid out on a white board.",
      body: [
        "A queue lets one part of a system hand work to another without waiting around for it.",
        "That sounds simple until something falls over halfway, so in this one I break it on purpose.",
      ],
      link: { text: "Watch on YouTube", href: site.links.YouTube },
    },
    {
      slug: "before-the-tea-goes-cold",
      title: "Shipping a feature before the tea goes cold",
      label: "Nov 2026",
      summary: "10 minutes",
      image: "/images/videos/before-the-tea-goes-cold.jpg",
      imageAlt: "A mug of milky tea on a bright red table.",
      body: [
        "One small feature, one cup of tea, and no cuts.",
        "The tea won, but only just.",
      ],
      link: { text: "Watch on YouTube", href: site.links.YouTube },
    },
    {
      slug: "load-balancing",
      title: "Two servers, one garage: load balancing",
      label: "Oct 2026",
      summary: "12 minutes",
      image: "/images/videos/load-balancing.jpg",
      imageAlt: "Two old cars parked in front of yellow garage doors.",
      body: [
        "Two servers, one of them slower than the other, and a queue of cars to explain it with.",
        "We start by taking turns and end up somewhere more sensible.",
      ],
      link: { text: "Watch on YouTube", href: site.links.YouTube },
    },
    {
      slug: "caching",
      title: "Caching, explained with an old camera",
      label: "Oct 2026",
      summary: "11 minutes",
      image: "/images/videos/caching.jpg",
      imageAlt: "An old film camera resting on piano keys.",
      body: [
        "A camera that remembers its last photo turns out to be a good way to talk about caches.",
        "The hard part is the same in both: knowing when the picture is out of date.",
      ],
      link: { text: "Watch on YouTube", href: site.links.YouTube },
    },
    {
      slug: "my-desk",
      title: "My desk, and every tool I stopped using",
      label: "Aug 2026",
      summary: "8 minutes",
      image: "/images/videos/my-desk.jpg",
      imageAlt: "A tidy dark desk with a monitor, keyboard, tablet and notebook.",
      body: [
        "Most desk videos are about what people bought. This one is about what I put back in the drawer.",
        "The drawer is now full.",
      ],
      link: { text: "Watch on YouTube", href: site.links.YouTube },
    },
  ],
};
