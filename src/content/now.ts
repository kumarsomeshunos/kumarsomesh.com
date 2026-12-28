import type { Now } from "./types";

export const now: Now = {
  path: "/now",
  title: "Now",
  intro: "What I'm reading, watching, listening to and playing.",
  allLabel: "Everything lately",
  kinds: [
    {
      slug: "books",
      path: "/now/books",
      title: "Books",
      singular: "Book",
      intro: "What I'm reading.",
      allLabel: "All books",
      items: [
        {
          slug: "the-quiet-compiler",
          title: "The Quiet Compiler",
          label: "Reading now",
          summary: "A novel about a programming language nobody can hear.",
          image: "/images/now/the-quiet-compiler.jpg",
          body: [
            "A novel about a programming language nobody can hear.",
            "It started slowly, then went two chapters without a line of dialogue. Those are the best two so far.",
            "I'm about two thirds in.",
          ],
        },
        {
          slug: "soft-restart",
          title: "Soft Restart",
          label: "Read in Nov 2026",
          summary: "Essays on doing it again, slower.",
          image: "/images/now/soft-restart.jpg",
          body: [
            "Twelve short essays by people who started over on purpose.",
            "The one about the bakery is worth the price of the book.",
          ],
        },
        {
          slug: "a-shed-of-ones-own",
          title: "A Shed of One's Own",
          label: "Read in Aug 2026",
          summary: "A year of building one small room.",
          image: "/images/now/a-shed-of-ones-own.jpg",
          body: [
            "Somebody spends a year building a shed and writes down every mistake.",
            "There are a lot of mistakes. It's a lovely shed.",
          ],
        },
      ],
    },
    {
      slug: "movies",
      path: "/now/movies",
      title: "Movies",
      singular: "Movie",
      intro: "What I'm watching.",
      allLabel: "All movies",
      items: [
        {
          slug: "harbour-lights",
          title: "Harbour Lights",
          label: "Watched in Dec 2026",
          summary: "One harbour, and a great deal of fog.",
          image: "/images/now/harbour-lights.jpg",
          body: [
            "A lighthouse keeper starts getting letters meant for somebody else.",
            "The fog does most of the acting, and it's very good.",
          ],
        },
        {
          slug: "city-facing-away",
          title: "City, Facing Away",
          label: "Watched in Oct 2026",
          summary: "Two people almost meet, for two hours.",
          image: "/images/now/city-facing-away.jpg",
          body: [
            "Two people live in the same building and keep missing each other by about a minute.",
            "I shouted at the lift.",
          ],
        },
        {
          slug: "the-last-barn",
          title: "The Last Barn",
          label: "Watched in Sep 2026",
          summary: "Nothing happens, and then it does.",
          image: "/images/now/the-last-barn.jpg",
          body: [
            "An hour and a half of a barn at night, and ten minutes I didn't see coming.",
            "Watch it with the lights off.",
          ],
        },
      ],
    },
    {
      slug: "music",
      path: "/now/music",
      title: "Music",
      singular: "Music",
      intro: "What I'm listening to.",
      allLabel: "All music",
      items: [
        {
          slug: "front-row-left-speaker",
          title: "Front Row, Left Speaker",
          label: "On repeat",
          summary: "A live album. You can hear the floor.",
          image: "/images/now/front-row-left-speaker.jpg",
          body: [
            "Recorded in one night, from what sounds like the third row.",
            "Somebody drops a glass in the fourth song. They kept it in.",
          ],
        },
        {
          slug: "neon-slowly",
          title: "Neon, Slowly",
          label: "Dec 2026",
          summary: "Good for the last hour of work.",
          image: "/images/now/neon-slowly.jpg",
          body: [
            "Slow, bright and mostly without words, which makes it easy to work to.",
            "The second half is better than the first.",
          ],
        },
        {
          slug: "winding-down",
          title: "Winding Down",
          label: "Oct 2026",
          summary: "Piano, and one clock.",
          image: "/images/now/winding-down.jpg",
          body: [
            "Nine quiet piano pieces with a clock ticking somewhere in the room.",
            "By the third one you stop noticing the clock. In the last one it stops, and you notice.",
          ],
        },
      ],
    },
    {
      slug: "games",
      path: "/now/games",
      title: "Games",
      singular: "Game",
      intro: "What I'm playing.",
      allLabel: "All games",
      items: [
        {
          slug: "paper-boats",
          title: "Paper Boats",
          label: "Playing now",
          summary: "Fold a boat and see how far it gets.",
          image: "/images/now/paper-boats.jpg",
          body: [
            "You fold a boat, put it in the water and see how far it gets.",
            "I'm 41 hours in, with no regrets.",
          ],
        },
        {
          slug: "second-controller",
          title: "Second Controller",
          label: "Finished in Sep 2026",
          summary: "The one your sibling always got.",
          image: "/images/now/second-controller.jpg",
          body: [
            "A two player game where one of the controllers doesn't quite work, on purpose.",
            "It is much more fun with the bad one.",
          ],
        },
        {
          slug: "garage-kings",
          title: "Garage Kings",
          label: "Playing now",
          summary: "Two cars, one drive, no brakes.",
          image: "/images/now/garage-kings.jpg",
          body: [
            "You and one other person try to park at the same time.",
            "Every round takes thirty seconds and ends in an argument.",
          ],
        },
      ],
    },
  ],
};
