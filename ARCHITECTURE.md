# Architecture

> **This file is maintained automatically by the AI. Do not edit manually unless correcting an error. The only field you need to fill in is the Project Description below — the AI derives or grows everything else.**

---

## Project Description

Somesh Kumar's personal website for kumarsomesh.com: a very simple, very fast site with projects, videos, blogs and a Now section (books, movies, music and games). Every section has its own page, and so does every item in it. An updates page lists every change to the site, a contact page has a form, and a banner in the menu bar shows a notification when there is one. A pop-up on the homepage can announce something, such as a new app. The footer shows a random quote on each visit.

---

## Project

- **Name:** kumarsomesh.com
- **Type:** Web app (static website)
- **Purpose:** Show Somesh Kumar's projects, videos, writing and current interests in one fast place
- **Target Users:** Recruiters, clients, other developers and curious visitors
- **Stage:** Live at kumarsomesh.com

---

## Tech Stack

| Layer | Choice | Version | Notes |
| ----- | ------ | ------- | ----- |
| Language | TypeScript | 5.9.3 | Strict mode |
| Framework | Next.js (App Router) | 16.5.3 | Every page is built ahead of time |
| UI | React | 19.3.1 | Server components, six client components (`NavLink`, `ThemeButton`, `CloseButton`, `PopupDialog`, `ContactForm`, `BotCheck`) |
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
├── amplify.jsonc            How AWS Amplify builds the site
├── data/                     The site's own content: change it without touching code
│   ├── README.md             How to change the site, for people who don't code
│   ├── site/                 Shown on every page, or about the whole site
│   │   ├── general.json      Name, job title, theme button label, email, YouTube channel, footer words
│   │   ├── menu.json         The menu, in this order
│   │   ├── banner.json       The banner above the menu. No message, no banner
│   │   ├── popup.json, popup.webp   The pop-up on the homepage and its picture. No title, no pop-up
│   │   ├── social-links.json Social links, on the contact page and in the search data
│   │   ├── footer-links.json Links to other projects, in the footer
│   │   ├── quotes.json       Quotes for the footer
│   │   └── share.png         Picture shown when the homepage is shared
│   ├── pages/                Words of one page each
│   │   ├── home.json         Greeting, intro, buttons, and the sections with their order and number of items
│   │   ├── sections.json     Title and short texts for each section
│   │   ├── contact.json      Words on the contact page
│   │   ├── errors.json       Words on the error pages, and greetings for addresses such as /wp-admin
│   │   ├── hidden.json       Messages in the console, the page source, robots.txt and humans.txt
│   │   └── updates.json      Words on the updates page, the GitHub repository, updates written by hand
│   ├── projects/<slug>/      One folder per project
│   ├── blogs/<slug>/         One folder per post
│   ├── videos/<slug>/        One folder per video
│   ├── now/kinds.json        Title and short texts for books, movies, music, games
│   ├── now/books.json, movies.json, games.json   Words shown with each. The items come from outside apps
│   ├── now/notes/<kind>/<slug>.md   The owner's own words, shown under that book, movie, song or game
│   ├── saved/                Written by the script every night. Don't edit: changes are overwritten
│   ├── saved/archive/        Every banner and pop-up so far, newest first. No page reads it
│   └── now/music/<slug>/    Songs, copied from Last.fm on 2026-10-19
│       ├── details.json      Title, date, summary, links and so on
│       ├── content.md        The full text
│       ├── thumbnail.webp    1280x800, 1280x720 for videos, 500x500 for songs
│       └── *.webp            Images used in content.md
├── .github/workflows/save-data.yml   Saves the newest data at midnight and commits it
├── scripts/                  save-data.mjs asks the outside apps, save-list.mjs writes what they answer, archive.mjs keeps old banners and pop-ups
└── src/
    ├── app/                  Controllers: one short file per page, sitemap, robots file, styles
    ├── models/               Models: one file per kind of content, and types.ts
    ├── services/             One file per outside app: youtube, hardcover, jellyfin, steam, github, resend, turnstile
    ├── components/           Views: one component per file, styles beside it
    │   ├── layout/           Header, notification, pop-up, footer
    │   ├── cards/            Cards and the pages made of them
    │   ├── item/             The page for one item
    │   ├── contact/          Contact form and its bot check
    │   ├── updates/          List of updates
    │   └── shared/           Small parts used in several places
    └── lib/                  Helpers: dates and text, Markdown, safe links, page titles, search data, photo sizes
```

---

## Architecture Overview

The app follows MVC, mapped onto the folders Next.js expects:

```
outside apps ──> src/services ──> scripts/save-data.mjs ──> data/saved   (every night)

data/ ──> src/models ──> src/app (pages) ──> src/components ──> HTML    (every build)
```

- **Controllers (`src/app`)** ask models for data and pass it to components. No data work happens here.
- **Models (`src/models`)** turn data files into the shapes in `types.ts`. Only models read `data/`. The only service used while someone visits belongs to the contact form: its action, a controller, has `turnstile.ts` check for spam programs and hands the message to `resend.ts`. The other services are only called by `scripts/save-data.mjs`; models use their types and read what it saved.
- **Services (`src/services`)** talk to one outside app each and know nothing about the site.
- **Views (`src/components`)** show what they are given. They import types from models, never data.
- Code files stay under about 120 lines.

**Two kinds of content**

- **From `data/`:** changes show straight away with `npm run dev`. The finished site needs a new `npm run build`. A mistake in a file gives an error that names the file.
- **From outside apps:** GitHub Actions runs `npm run save-data` at midnight in India. It saves the lists and pictures in `data/saved` and commits them if anything changed, which makes Amplify build the site. No page calls an outside app, so none of them can break or slow down a visit or a build. If an app fails or gives an empty list, its old data stays, the others are still saved, and the run is marked as failed so that GitHub sends an email. Start it by hand with "Run workflow" on the repository's Actions page, or with `npm run save-data` on this computer.

**How each source joins in**

- **Books** come only from Hardcover: public books marked as being read or read. The want-to-read list is not shown, and a book without a cover is left out.
- **Movies and shows** come only from Jellyfin: watched movies, and shows with at least one watched episode, dated by the latest one. Anything watched there becomes public here.
- **Pictures** of books, movies and games are saved as `.webp`, at most 500px wide, and downloaded again only when they change. The address of the Jellyfin server never appears in a file, on a page or in the script's log, because the repository and its logs are public. For the same reason only the month something was watched is saved.
- **Games** come only from Steam: every game with playing time, in whole hours. A game without a poster in the store is left out.
- **Videos** come from `data/videos` and, with a key, from YouTube. If a folder has the same `youtube` id as an upload, the folder wins, so it can hold a better address, a longer text or `draft: true` to hide the video.
- **Updates** are the entries in `data/pages/updates.json` plus every commit pushed to the repository, grouped by day. New commits appear after the next midnight, and the automatic ones are left out. Commit messages are public on this page. The commits of the six older website repositories, back to September 2023, were copied into the file once, because most of those repositories are private: `portfolio-website-backend`, `portfolio-website-frontend`, `personal-website-frontend`, `kumarsomesh.com-backend`, `kumarsomesh.com-X` and `kumarsomesh.com-XI`. Credits, session links and details of the admin sign-in were left out.

**To add content:** add a folder (its name becomes the address), or a line to a list file.

**To connect another app:** write a service, then use it in that kind's model, as `books.ts` does. Pages and components stay the same.

A few things stay in the code: colours and fonts, the favicon, and small interface words such as "Skip to content", "Made with" and "Built with".

---

## Data Models

Defined in `src/models/types.ts`.

- **Details:** what `details.json` holds. `title`, `date` (YYYY-MM-DD), `summary` and `imageAlt` are required. `label` replaces the date on screen. `draft: true` hides the item everywhere.
- **Item:** Details plus its slug, address and thumbnail.
- **Quote:** `text` and `author`, both required.
- **Link:** `label` and `href`, both required. Used by the menu, homepage buttons, footer links and social links.
- **Update:** `date` and `title`, both required, and `text` in Markdown.
- **Notification:** `message`, `link` (`label` and `href`, can be empty) and `close`, the button's name for screen readers.
- **Popup:** `title`, `text`, `imageAlt`, `link` (`label` and `href`) and `close`, the button's name for screen readers. Changing the title shows it again to everyone.
- **Archived banner or pop-up:** the same fields, plus `date`, the day it was saved, and for a pop-up `picture`, its file in `data/saved/archive`.
- **Message:** what a visitor writes in the contact form. It is emailed and never stored.
- **PageInfo:** a page's address, title, intro and search description.
- **SectionInfo:** PageInfo plus the text of links back to the section.
- **Collection:** SectionInfo plus its items.
- **Now:** SectionInfo plus its kinds. Each **NowKind** is a Collection.

---

## API Surface

| Interface | Method/Signature | Purpose | Auth |
| --------- | ---------------- | ------- | ---- |
| `/` | Page | Homepage, as laid out in `data/pages/home.json` | None |
| `/projects`, `/videos`, `/blogs` | Page | Everything in a section | None |
| `/projects/<slug>`, `/videos/<slug>`, `/blogs/<slug>` | Page | One item | None |
| `/now` | Page | Books, movies, music and games | None |
| `/now/<kind>`, `/now/<kind>/<slug>` | Page | One kind, one item | None |
| `/updates` | Page | Every change to the site, by day | None |
| `/contact` | Page | Contact form, email and social links | None |
| `sendMessage` | Server action | Checks the contact form and emails it | None, hidden field against spam |
| `/sitemap.xml`, `/robots.txt` | File | For search engines | None |
| `/humans.txt` | File | A joke for whoever looks | None |
| `/about`, `/books/<slug>`, `/videos/<YouTube id>` | Redirect | Addresses of the previous site, sent to `/`, `/now/books` and the video's page | None |

Any other address returns a 404. Its words depend on the address: `errors.json` has greetings for people looking for an admin page or a password file.

---

## Key Design Decisions

- **Static pages only.** Considered rendering on request. Static won because speed is the main goal and content changes rarely.
- **One folder per item.** Considered one large JSON file per section. Folders keep an item's text and images together and make changes easy to review.
- **`data/` is the only source of content.** Everything is JSON, Markdown or images, so the site can be changed without touching code.
- **Official YouTube API.** Considered YouTube's public feed, which needs no key. It answered 503 for every channel on 2026-12-28, so the site can't rely on it.
- **The random quote is picked in the browser.** The pages are built ahead of time, so a short script picks the quote before anything is drawn. Without JavaScript the first quote shows.
- **Images inside the repository.** They used to load from Prismic, Prismock and Unsplash. Local copies are faster and can't disappear.
- **MVC with services.** One data access file had grown to do every model's job. Splitting it keeps files short, and a section can move to an outside app without touching its page.
- **Data saved in the repository every night.** Pages used to ask the apps themselves once an hour. Amplify doesn't always keep finished pages, so one visitor could cause dozens of requests, Hardcover refused them, and pages failed. The price is data that can be a day old, and pulling before pushing.
- **Pictures are made smaller with `sharp`,** the copy that Next.js already installs, so it isn't a dependency of its own.
- **Hardcover for books.** Considered Google Books, which is mainly a catalogue, and Goodreads, which has no API any more. Hardcover tracks reading status.
- **Book descriptions are treated as plain text.** Anyone can edit them on Hardcover, so they can't be allowed to add HTML or links.
- **Resend for the contact form.** One request with no new package, and a free plan. Its shared sender only delivers to the address the Resend account was made with.
- **Turnstile for the contact form.** The form had only a hidden field against spam programs, so one could have flooded the inbox. Considered a rate limit in Cloudflare, which doesn't cover the amplify.app address. Turnstile stays hidden unless it has doubts, and needs JavaScript.
- **Security headers are in `next.config.ts`.** They stop other sites from showing this one in a frame, and list everything a page may load. A new outside script, picture address or embed has to be added there first. Inline scripts are allowed, because the stricter way (a new code for each visit) would mean pages can't be built ahead of time.
- **Links in Markdown can only go to web pages, email addresses and places on this site** (`src/lib/links.ts`). Commit messages show on the updates page, so a link in one must not be able to run code.
- **`marked` for Markdown.** Considered `react-markdown`, which brings in many more packages. `marked` has no dependencies and runs only during the build.
- **Plain CSS.** Considered Tailwind. The design is small enough that a framework would add more than it saves.
- **The pop-up shows once, only on the homepage.** Google warns that boxes covering a page can hurt its place in search, so it never covers the page someone came from a search to read, other than the homepage.
- **Pages for single books, movies, songs and games stay out of search** (`noindex`, not in the sitemap). Their text comes from other places, and Google prefers sites with original text. The lists themselves are in.
- **Search data:** the homepage says whose site it is (`ProfilePage`, `Person`, `WebSite`), posts say who wrote them. No video data yet. It became possible when videos started playing on the page.
- **Pictures in a text get a set width.** Without it the browser keeps no room for them, and the text jumps when they arrive.
- **Dark mode is one list of colours.** Every colour in `globals.css` has a light and a dark value (`light-dark()`). The page follows the visitor's device until they press the half circle in the menu; the browser remembers that choice, and `ThemeScript` brings it back before anything is drawn. Pages always print in light. The pop-up picture sits on white, so dark logos stay readable.
- **Videos load YouTube only when pressed.** Its player would add a lot of weight to every video page. Until then the page shows our own picture, which is a plain link to YouTube without JavaScript. The player comes from `youtube-nocookie.com`, allowed in `next.config.ts`.
- **Greetings for snoopers are picked in the browser.** Considered a page for each address, or rewrites. This way every missing address is still a real 404, and Amplify, which has refused routing rules before, needs none.
- **`robots.txt` is a route of its own,** because the file Next.js writes can't hold a note.
- **Links to other websites open in a new tab.** One rule, `linkTarget` in `src/lib/links.ts`, decides for components and Markdown alike. A new link to an address from `data/` should use it.
- **The nightly run archives banners and pop-ups.** Considered asking the owner to copy the old one first, which is easy to forget. It is in `data/saved` because the nightly run already commits that folder. A version replaced before midnight is only in the Git history.
- **Notes on books, movies, songs and games live apart from `data/saved`,** so the nightly update can't overwrite them. A note whose item is gone is ignored, so that a change in an outside app never breaks a build.
- **System fonts.** Georgia and Verdana need no download.

---

## Environment Variables

Kept in `.env`, which is never committed. The same values have to be set wherever the site is hosted.

| Variable | Purpose | Required | Default |
| -------- | ------- | -------- | ------- |
| `HARDCOVER_API` | Shows books | No | Its saved data stays as it is |
| `RESEND_API_KEY` | Delivers contact form messages | For the form | The form asks people to email instead |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Keeps spam programs out of the contact form. `.env` has Cloudflare's public test keys, the host needs the real ones. The site key is public and read during the build | For the form | The form asks people to email instead |
| `GITHUB_TOKEN` | Raises GitHub's limit of 60 requests an hour, which a shared host can use up | No | Asks without a token |
| `JELLYFIN_URL`, `JELLYFIN_API_KEY`, `JELLYFIN_USER_ID` | Shows movies and shows | No | Its saved data stays as it is |
| `STEAM_API_KEY`, `STEAM_ID` | Shows games | No | Its saved data stays as it is |
| `LASTFM_API_KEY`, `LASTFM_USERNAME` | Not used. Last.fm refuses the key: its owner needs a Pro subscription (error 33) | No | Nothing |
| `YOUTUBE_API_KEY` | Shows new videos without adding a folder | No | Only the videos in `data/videos` show |

---

## External Integrations

YouTube and Resend are ready and wait for a key. Music is a copy until it has a source:

| Service | Purpose | Auth | Failure Mode |
| ------- | ------- | ---- | ------------ |
| Hardcover (GraphQL) | Books and covers | API key, can expire | The saved data stays |
| GitHub | Commits for the updates page | Optional token | The saved data stays |
| Resend | Contact form email | API key | The visitor is asked to email instead and keeps their text |
| Cloudflare Turnstile | Bot check on the contact form | Site key and secret key | The visitor is asked to email instead and keeps their text |
| YouTube Data API v3 | New videos | API key | The saved data stays |
| Jellyfin | Watched movies and shows, and their posters | API key and user id | The saved data stays |
| Steam (Web API and store) | Played games, store text and posters | API key; none for the store | The saved data stays |

---

## Testing Strategy

`node --test` checks which links are allowed, how busy outside apps are asked again, and that saving a list never loses data; nothing else has automated tests yet. `npm run build` checks types and fails if an item has a missing file or image. All 131 pages were checked by script at five screen widths (320 to 1440) on 2026-12-28, along with the pop-up and the contact form (with a stand-in for Resend). No page moves while it loads (layout shift of 0 at 390 and 1280 wide).

---

## Deployment & Infrastructure

AWS Amplify (app `kumarsomesh-com`, Mumbai region) builds the `main` branch from GitHub, using the settings in `amplify.jsonc`. Live at https://kumarsomesh.com, and at https://kumarsomesh-com.amplify.app, since 2026-12-28. Amplify needs only the Turnstile keys, and the Resend key once there is one. A change to them needs a new deploy. The keys for Hardcover, Jellyfin and Steam belong in the GitHub repository's Actions secrets, for the nightly run.

Email for the domain goes through Zoho. Its DMARC record in Cloudflare sends fake mail from `@kumarsomesh.com` to spam (`p=quarantine`), and leaves subdomains alone (`sp=none`), because `first`, `hisaab` and `plan90` send through Resend and no report has shown yet that their mail passes. Copies that a recipient's own system forwards fail the check, so those may land in spam.

On this computer: `npm run dev` for development; `npm run build` then `npm run start` for the real thing.

---

## Technical Debt

- [ ] The songs are a copy and don't update by themselves.
- [ ] `amplify.jsonc` holds Amplify's Next.js adapter at 1.1.0. Version 1.1.1 writes routing rules Amplify refuses, so the deploy step fails ([issue 229](https://github.com/aws-amplifygen3/amplifygen3/issues/229)). Move to the first version after 1.1.1.
- [ ] The YouTube and Resend connections were only tested with stand-in answers, because there are no keys yet.
- [ ] Eight projects had no image and use a dummy photo: banking-system, contactsapp, ediimg, ieee-breached-3-0, imdb-clone, obe-tool-for-manipal, scripts, server-setup-script.
- [ ] Three posts are hidden as drafts because they had no real text: digitalocean-200, new-to-books, portfolio-website.
- [ ] Four projects had another project's README as their text, so they show only their short description: genesis, portfolio-website, startup-weekend-jaipur, tedx-mu-jaipur.
- [ ] Hardly any automated tests: only `links.test.mjs` and `retry.test.mjs` in `src/lib`, and `save-list.test.mjs` in `scripts`.
- [ ] GitHub can start the nightly run late, and turns it off after 60 days without activity in the repository.

---

## Known Bugs

- [ ] An address with a broken `%` code, such as `/projects/%zz`, gives a 500 error instead of a 404. It comes from Next.js, not from our code.
- [ ] `first.kumarsomesh.com` shows "deployment paused" (seen 2026-12-29), so both links to First lead nowhere until its hosting is back.
- [ ] Several older project links no longer work (domains that expired, repositories that are private or gone).
- [ ] The Prismock write-up says its images are served by Prismock. They are now local copies.

---

## Out of Scope

- [ ] **Backlog: music source.** Last.fm needs a Pro subscription. Other options are ListenBrainz, Spotify, or music played through Jellyfin.

---

## Changelog

| Date | Change |
| ---- | ------ |
| 2026-12-28 | Built the site in the approved "Pictures" design, with search, accessibility and favicon support. |
| 2026-12-28 | Moved all content into `data/`, added the real projects and posts with local images, and added these documents. |
| 2026-12-28 | Added quotes and moved the remaining site text and the share picture into `data/`. |
| 2026-12-28 | Added the 12 real videos and the YouTube connection. Menu, footer and social links now come from `data/`, and one random quote shows in the footer. |
| 2026-12-28 | Split the code into models, services and views. Books now come from Hardcover. Added the contact page and form, updates page, notification banner, sticky menu and a home layout file. |
| 2026-12-28 | Explained every key in `.env`. Tested the Jellyfin, Steam, Last.fm and GitHub keys: all work except Last.fm. |
| 2026-12-28 | Added `amplify.jsonc` to get past a bug in the Amplify adapter that made every deploy fail. |
| 2026-12-28 | Movies and shows now come from Jellyfin, and games from Steam. Music moved to the backlog. |
| 2026-12-28 | Fixed movie pictures on Amplify by showing them without its image resizing. |
| 2026-12-28 | Movies, shows and games now show their posters whole, like the book covers. |
| 2026-12-28 | Added the history of the older website repositories to the updates page, back to September 2023. |
| 2026-12-28 | Every thumbnail is now shown whole with a margin around it, like the posters. |
| 2026-12-28 | Replaced the dummy albums with real songs, added a pop-up for Plan90, the top banner, a new favicon in the site's style, and better search data. Rewrote the small texts in the owner's voice, and cut the footer down to a quote, other projects and 42. Pages no longer move while they load. Tested every page on phone, tablet and desktop sizes. |
| 2026-12-28 | Added dark mode, with a switch in the menu. |
| 2026-12-29 | Checked the security of the whole site: no keys are visible to visitors. Added a bot check to the contact form, security headers, and a list of allowed links. Cloudflare now refuses encryption older than TLS 1.2. |
| 2026-12-29 | Read 14 email reports: everything sent through Zoho passed. Fake mail from the domain now goes to spam. Explained the keys in `.env` in more detail. |
| 2026-12-29 | A deploy failed because Hardcover got too many requests. The site now waits and tries again when Hardcover or Steam is busy. |
| 2026-12-29 | Hardcover refused many requests at once, which broke movie, song and game pages too. Each page now asks only its own app, and books have a saved copy for when Hardcover refuses. Visitors no longer wait for a busy app. |
| 2026-12-29 | GitHub now saves all data from outside apps in the repository at midnight. Pages read only that, so no page calls an outside app any more. This replaced the saved copy of the books. |
| 2026-12-29 | The Plan90 links in the banner and pop-up open a new tab. Corrected the LinkedIn and X links and added First. Compared `data/` with the old site's database once, by hand: added the full AI agents guide and the newer project and post texts without dashes. The site has no connection to that database. |
| 2026-12-29 | First run of the nightly update on GitHub worked: it reached Hardcover, Jellyfin, Steam and GitHub, and its commit started an Amplify build. |
| 2026-12-29 | Sorted the loose files in `data/` into `site` and `pages`, gave the menu and banner files plain names, and wrote `data/README.md`, a guide for people who don't code. Added buttons under the homepage intro, set in `pages/home.json`. |
| 2026-12-29 | Rewrote project cards, project openings and song notes in the owner's voice. Added hidden messages, `humans.txt`, funnier error pages and greetings for snoopers. Videos play on their page. Books, movies, songs and games can have a note in `data/now/notes`. |
| 2027-01-02 | Every version of the banner and pop-up is now kept in `data/saved/archive`, added by the nightly run. |
| 2027-01-02 | New banner about the apps that are down. Every link to another website now opens in a new tab. |
