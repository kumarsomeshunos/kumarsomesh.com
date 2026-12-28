# Architecture

> **This file is maintained automatically by the AI. Do not edit manually unless correcting an error. The only field you need to fill in is the Project Description below — the AI derives or grows everything else.**

---

## Project Description

Somesh Kumar's personal website for kumarsomesh.com: a very simple, very fast site with projects, videos, blogs and a Now section (books, movies, music and games). Every section has its own page, and so does every item in it. The footer shows a random quote on each visit.

---

## Project

- **Name:** kumarsomesh.com
- **Type:** Web app (static website)
- **Purpose:** Show Somesh Kumar's projects, videos, writing and current interests in one fast place
- **Target Users:** Recruiters, clients, other developers and curious visitors
- **Stage:** Prototype, not deployed

---

## Tech Stack

| Layer | Choice | Version | Notes |
| ----- | ------ | ------- | ----- |
| Language | TypeScript | 5.9.3 | Strict mode |
| Framework | Next.js (App Router) | 16.5.3 | Every page is built ahead of time |
| UI | React | 19.3.1 | Server components, one client component (`NavLink`) |
| Styling | Plain CSS and CSS modules | — | No CSS framework, system fonts only |
| Content | JSON and Markdown files | — | In `data/` |
| Runtime | Node.js | 20.9 or later | Built with 24 |
| Package manager | npm | 11 | Exact versions pinned |

---

## Dependencies

| Package | Purpose | Added |
| ------- | ------- | ----- |
| next | Framework, routing, image resizing | 2026-12-28 |
| react, react-dom | UI | 2026-12-28 |
| marked | Turns Markdown into HTML during the build | 2026-12-28 |
| typescript, @types/* | Type checking (development only) | 2026-12-28 |

---

## File Structure

```
.
├── data/                     The site's database: all content
│   ├── site.json             Name, intro, email, YouTube channel, footer words, page not found
│   ├── sections.json         Title and short texts for each section
│   ├── navigation.json       The menu, in this order
│   ├── footer-links.json     Links to other projects, in the footer
│   ├── social-links.json     Social links, in the footer
│   ├── quotes.json           Quotes for the footer (real)
│   ├── share.png             Picture shown when the homepage is shared
│   ├── projects/<slug>/      One folder per project (real)
│   ├── blogs/<slug>/         One folder per post (real)
│   ├── videos/<slug>/        One folder per video (real)
│   ├── now/kinds.json        Title and short texts for books, movies, music, games
│   └── now/<kind>/<slug>/    books, movies, music, games (dummy)
│       ├── details.json      Title, date, summary, links and so on
│       ├── content.md        The full text
│       ├── thumbnail.webp    1280x800
│       └── *.webp            Images used in content.md
└── src/
    ├── app/                  Pages, sitemap, robots file, favicon, global styles
    ├── components/           One component per file, styles beside it
    └── lib/
        ├── content.ts        The only file that reads data/
        ├── youtube.ts        Asks YouTube for new videos
        ├── markdown.ts       Markdown to HTML
        ├── metadata.ts       Titles, descriptions, sharing details
        ├── structured-data.ts  Descriptions for search engines
        ├── photo-sizes.ts    How wide photos are drawn
        └── types.ts
```

---

## Architecture Overview

```
data/ ──> src/lib/content.ts ──> pages in src/app ──> components ──> static HTML
```

Everything happens during the build. `content.ts` reads the folders in `data/`, leaves out drafts and sorts by date, newest first. The pages pass items to components, and Next.js writes plain HTML files. Nothing is fetched when someone visits, except resized images.

Videos have a second source. When `YOUTUBE_API_KEY` is set, `youtube.ts` asks YouTube for the channel's newest 50 videos, at most once an hour. A video that has no folder in `data/videos` gets a card and a page of its own. If a folder has the same `youtube` id, the folder wins, so it can hold a better address, a longer write-up or `draft: true` to hide the video. If YouTube fails during a build, the build stops with an error.

To add an item, add a folder. Its name becomes the address. To add a quote or a link, add a line to its file.

Changes in `data/` show straight away with `npm run dev`. The finished site needs a new `npm run build`. If a file has a mistake, the error names the file.

A few things stay in the code: which sections exist, their order on the homepage, how many items the homepage shows, colours and fonts, the favicon, and small interface words such as "Skip to content", "Made with" and "Built with".

---

## Data Models

Defined in `src/lib/types.ts`.

- **Details:** what `details.json` holds. `title`, `date` (YYYY-MM-DD), `summary` and `imageAlt` are required. `label` replaces the date on screen. `draft: true` hides the item everywhere.
- **Item:** Details plus its slug, folder, address and thumbnail.
- **Quote:** `text` and `author`, both required.
- **Link:** `label` and `href`, both required. Used by the menu, footer links and social links.
- **SectionInfo:** a section's address, title, intro and search description.
- **Collection:** SectionInfo plus its items.
- **Now:** SectionInfo plus its kinds. Each **NowKind** is a Collection.

---

## API Surface

| Interface | Method/Signature | Purpose | Auth |
| --------- | ---------------- | ------- | ---- |
| `/` | Page | Homepage: the newest three of each section, one of each Now kind | None |
| `/projects`, `/videos`, `/blogs` | Page | Everything in a section | None |
| `/projects/<slug>`, `/videos/<slug>`, `/blogs/<slug>` | Page | One item | None |
| `/now` | Page | Books, movies, music and games | None |
| `/now/<kind>`, `/now/<kind>/<slug>` | Page | One kind, one item | None |
| `/sitemap.xml`, `/robots.txt` | File | For search engines | None |

Any other address returns a 404.

---

## Key Design Decisions

- **Static pages only.** Considered rendering on request. Static won because speed is the main goal and content changes rarely.
- **One folder per item.** Considered one large JSON file per section. Folders keep an item's text and images together and make changes easy to review.
- **`data/` is the only source of content.** Everything is JSON, Markdown or images, so the site can be changed without touching code.
- **Official YouTube API.** Considered YouTube's public feed, which needs no key. It answered 503 for every channel on 2026-12-28, so the site can't rely on it.
- **The random quote is picked in the browser.** The pages are built ahead of time, so a short script picks the quote before anything is drawn. Without JavaScript the first quote shows.
- **Images inside the repository.** They used to load from Prismic, Prismock and Unsplash. Local copies are faster and can't disappear.
- **One data access file.** Sections can move to an API one at a time without touching pages.
- **`marked` for Markdown.** Considered `react-markdown`, which brings in many more packages. `marked` has no dependencies and runs only during the build.
- **Plain CSS.** Considered Tailwind. The design is small enough that a framework would add more than it saves.
- **System fonts.** Georgia and Verdana need no download.

---

## Environment Variables

Kept in `.env.local`, which is never committed. The planned Now integrations will need keys too.

| Variable | Purpose | Required | Default |
| -------- | ------- | -------- | ------- |
| `YOUTUBE_API_KEY` | Shows new videos without adding a folder | No | Only the videos in `data/videos` show |

---

## External Integrations

YouTube is ready and waits for a key. The others are planned for the Now section, replacing the dummy items:

| Service | Purpose | Auth | Failure Mode |
| ------- | ------- | ---- | ------------ |
| YouTube Data API v3 | New videos | API key | Existing pages stay, a new build stops |
| Jellyfin (planned) | Movies and shows | To be decided | To be decided |
| Steam (planned) | Games | To be decided | To be decided |
| Last.fm (planned) | Music | To be decided | To be decided |

Books are in the backlog, under Out of Scope.

---

## Testing Strategy

No automated tests yet. `npm run build` checks types and fails if an item has a missing file or image. Links and layout were checked by hand on 2026-12-28.

---

## Deployment & Infrastructure

Not deployed. `npm run dev` for development; `npm run build` then `npm run start` for the real thing.

---

## Technical Debt

- [ ] All Now items are dummy content. Replace them before the site goes live.
- [ ] The YouTube connection was only tested with stand-in answers, because there is no key yet.
- [ ] Eight projects had no image and use a dummy photo: banking-system, contactsapp, ediimg, ieee-breached-3-0, imdb-clone, obe-tool-for-manipal, scripts, server-setup-script.
- [ ] Three posts are hidden as drafts because they had no real text: digitalocean-200, new-to-books, portfolio-website.
- [ ] Four projects had another project's README as their text, so they show only their short description: genesis, portfolio-website, startup-weekend-jaipur, tedx-mu-jaipur.
- [ ] No automated tests.

---

## Known Bugs

- [ ] The AI agents video on YouTube promises a full guide at `/videos/ai-agents-simply-explained`. The page exists, but the guide is not on it yet.
- [ ] Several older project links no longer work (domains that expired, repositories that are private or gone).
- [ ] The Prismock write-up says its images are served by Prismock. They are now local copies.

---

## Out of Scope

- [ ] **Backlog: books source.** Google Books was the first idea. It can list a public shelf, but it is mainly a catalogue. Hardcover, which tracks reading status and has an API, is the suggested alternative. Not decided.

---

## Changelog

| Date | Change |
| ---- | ------ |
| 2026-12-28 | Built the site in the approved "Pictures" design, with search, accessibility and favicon support. |
| 2026-12-28 | Moved all content into `data/`, added the real projects and posts with local images, and added these documents. |
| 2026-12-28 | Added quotes and moved the remaining site text and the share picture into `data/`. |
| 2026-12-28 | Added the 12 real videos and the YouTube connection. Menu, footer and social links now come from `data/`, and one random quote shows in the footer. |
