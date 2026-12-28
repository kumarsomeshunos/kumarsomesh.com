**A social network with a classic soul.** first is a small, complete social network: a page of your own, a feed of the people you follow, comments, likes, stories that disappear after a day, highlights that stay, one-to-one messages, and the choice to keep your account public or private. It looks the way the social web looked around 2006, on purpose, in its own colours. It installs on a phone like an app. And it speaks ActivityPub, so someone on Mastodon, Pixelfed or Threads can follow `@you@first.kumarsomesh.com` and see your posts in their own app.

The name is an acronym for the five places most of us learned to post: **f**acebook, **i**nstagram, **r**eddit, **s**napchat, **t**witter. Borrowed as a nod, not an endorsement. The idea was to keep what was good about them and put the people first.

- Live: [first.kumarsomesh.com](https://first.kumarsomesh.com)
- Code: [github.com/kumarsomeshunos/first](https://github.com/kumarsomeshunos/first)

![The home feed on a laptop: a composer, the latest from the people you follow, the story tray and navigation on the left](the-home-feed-on-a-laptop.webp)

## What it does

**Your page.** A cover photo, a picture, a name and a handle, tabs for posts, about, stories, followers and following. Public pages are readable without an account, so a link to your page works for anyone.

**A feed, and only a feed.** Your posts and the people you follow, newest first. No ranking, no suggestions, no ads. Posts carry up to four photos or one video, and an audience: everyone, followers only, or unlisted.

**Stories and highlights.** A photo or video that lives for 24 hours, with a tray of the people you follow, seen and unseen. Keep the good ones on your profile, or gather them into highlights that stay for good.

**Messages.** One to one, text and one photo. A first message from someone you don't follow waits in a requests list until you reply. No read receipts, no typing dots, nothing you have to manage.

**Private accounts.** Turn it on and you approve who follows you. Only followers see your posts and stories; everyone else sees the page header and a locked wall.

**The fediverse.** Your address here works like an email address. Paste it into the search box on Mastodon, Pixelfed or Threads and people there can follow you; your posts show up in their app as you post them, and their likes and replies come back to yours.

![A profile on a phone: cover, picture, name, address for other networks, tabs and posts](a-profile-on-a-phone-cover.webp)
![The same app in dark mode, on the home feed](the-same-app-in-dark-mode.webp)

## The look

The grammar of the 2004 to 2008 social sites, without copying any of them: a solid top bar, white boxes with coloured title bars, small Tahoma, square pictures, picture grids of people. Forest green on warm paper by day, on dark soil at night. Every colour is a token and every size is in rem, so the app has a light and a dark theme, four text sizes, and a simple mode that drops to one column with bigger type and only the essentials. Icons are drawn for the app, one grid and one stroke weight, with their names on hover.

Everything moves on purpose: boxes and rows rise in, controls transition, comments and progress bars grow and shrink rather than jump, hearts pop, counters tick. And nothing jumps by accident: pictures reserve their space before they load, lists show placeholders in their final shape, and the page starts in its logged-in layout. Measured with Chrome's layout-shift entries on every page at phone and laptop widths, the cumulative layout shift is zero.

![Settings: colours, text size and simple mode, the profile and cover pictures with upload progress](settings-colours-text-size-and-simple.webp)

## How it is built

**The API** is FastAPI on MongoDB, fully async, with Pydantic models for every request and response. Routers only speak HTTP; services own every rule and every database call, which is what let the ActivityPub layer reuse them unchanged. Media goes through one storage interface to Cloudflare R2 in production or MinIO and a local folder in development. Cursor pagination everywhere, per-user rate limits, an in-process delivery worker with backoff for federation. 219 integration tests run against a real MongoDB and a fake remote server.

**The web app** is Next.js exported as static files, so it needs no server of its own: every page is a client component that talks to the API. It is an installable progressive web app with a hand-written service worker, one global stylesheet, no CSS framework, no animation library, no data library. The whole fediverse identity lives on the site's domain; the static host forwards the federated paths to the API, because Threads insists the handle and the actor share a domain.

**Federation** is ActivityPub with HTTP Signatures: WebFinger, NodeInfo, actor documents, an inbox that verifies every delivery and hands it to the same services the app uses, an outbox that turns events into signed activities. Verified end to end against Mastodon and Threads.

![The story viewer, dark mode](the-story-viewer-dark-mode.webp)
![A conversation on a phone, dark mode](a-conversation-on-a-phone-dark.webp)

## Where it runs

The site is on Vercel; the API runs in Docker on a home server behind Cloudflare; MongoDB Atlas holds the data and Cloudflare R2 the media. The repository's ARCHITECTURE.md carries every decision, the full API contract, and step-by-step runbooks for running it locally and hosting it under your own domain. The site's own [hosting guide](https://first.kumarsomesh.com/about/hosting) says the same in plain words.

## What I would do next

Following people on other servers from here, so their posts appear in the feed. Push notifications. A swipe story viewer. Thumbnails and video transcoding. Each is designed for; none is built yet.
