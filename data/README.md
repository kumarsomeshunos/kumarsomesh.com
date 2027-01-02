# How to update the website

Almost everything you read on the website is in this folder. You don't need to know how to code to change it.

## Where to find things

| I want to change | Open |
| --- | --- |
| The homepage: greeting, intro, buttons, which sections it shows and how many items | `pages/home.json` |
| My name, job title or email address | `site/general.json` |
| The menu | `site/menu.json` |
| The banner at the top of every page | `site/banner.json` |
| The pop-up on the homepage | `site/popup.json`, and its picture `site/popup.webp` |
| Every banner and pop-up I've had so far | `saved/archive/`, only to look at |
| My social links | `site/social-links.json` |
| The links to my other projects, in the footer | `site/footer-links.json` |
| The quotes in the footer | `site/quotes.json` |
| The picture people see when the site is shared | `site/share.png` |
| The titles and intros of Projects, Videos, Blogs and Now | `pages/sections.json` |
| The words on the contact page | `pages/contact.json` |
| The words on the updates page, and updates written by hand | `pages/updates.json` |
| The words on error pages, and the jokes for people who try addresses like `/wp-admin` | `pages/errors.json` |
| The hidden messages: in the console, in the page source, in `/robots.txt` and in `/humans.txt` | `pages/hidden.json` |
| A project | its folder in `projects/` |
| A blog post | its folder in `blogs/` |
| A video | its folder in `videos/` |
| A song | its folder in `now/music/` |
| What I think of a book, movie, show, song or game | a file in `now/notes/`, see below |
| The titles and intros of Books, Movies, Music and Games | `now/kinds.json` |
| Small words beside books, movies and games, such as "Reading now" | `now/books.json`, `now/movies.json`, `now/games.json` |

**Don't edit `saved/`.** A program fills it every night and overwrites what is there. To change those lists, change them where they come from:

| List | Comes from |
| --- | --- |
| Books | Hardcover: books marked as reading or read |
| Movies and shows | Jellyfin: whatever was watched |
| Games | Steam: whatever was played |
| Updates | The messages of the commits in this repository |

## Put a change online

**In the browser:** open the file on GitHub, press the pencil, make the change and press "Commit changes". The site rebuilds itself and shows the change a few minutes later.

**On a computer:** run `npm run dev` and open http://localhost:3000 to see changes as you save them. When you're happy, commit, run `git pull`, then `git push`.

If a file has a mistake in it, the new version isn't published and the website stays as it was. The error in the Amplify build names the file.

## Add a project, post, video or song

1. Make a new folder in `projects/`, `blogs/`, `videos/` or `now/music/`. Its name becomes the address, so use small letters and dashes: `projects/my-new-app` becomes `/projects/my-new-app`.
2. Put these three files in it:

| File | What it is |
| --- | --- |
| `details.json` | The title, date and other facts. Copy the example below |
| `content.md` | The full text, in Markdown |
| `thumbnail.webp` | The picture. 1280x800 for projects and posts, 1280x720 for videos, 500x500 for songs |

```json
{
  "title": "My new app",
  "date": "2026-12-29",
  "summary": "One line for the card.",
  "imageAlt": "What the picture shows, for people who can't see it."
}
```

Those four are always needed. The rest are optional:

| Add | To |
| --- | --- |
| `"draft": true` | Hide it until it's ready |
| `"description": "..."` | Give search engines a longer text than the summary |
| `"label": "Played in May 2026"` | Show these words in place of the date |
| `"links": [{ "text": "GitHub", "href": "https://github.com/..." }]` | Show links under the text |
| `"authors": ["Somesh Kumar", "A friend"]` | Say who else made it |
| `"technologies": ["Python", "React"]` | Say what it was built with |
| `"youtube": "8v4xubC75_s"` | Say which YouTube video this is, so it plays on the page. Only for videos |

`status`, `version`, `codeName`, `license` and `tags` are only notes. The website doesn't show them.

The newest date comes first. To remove something, delete its folder, or hide it with `"draft": true`.

**More pictures:** put them in the same folder as `.webp` files, at most 1280 wide, and write `![What it shows](my-picture.webp)` in `content.md`.

## Write a note under a book, movie, show, song or game

Make a file in `now/notes/` named like the page's address. For `/now/books/red-rising`, that is `now/notes/books/red-rising.md`. Write anything in it, in Markdown, and it shows on that page under "What I think". Delete the file to take it off again. The folders are `books`, `movies` (shows too), `music` and `games`.

## Old banners and pop-ups

To post a new one, just write over the old one in `site/banner.json` or `site/popup.json`. Every night, a program copies what is there to `saved/archive/`, unless that version is there already:

- `banners.json` and `popups.json` list every version, newest first. `date` is the day it was saved.
- `popups/` has the picture of each pop-up.

To use an old one again, copy its words back to `site/`, without `date` and `picture`. For a pop-up, also copy its picture over `site/popup.webp`.

One that is replaced before midnight is not in the archive. GitHub still has it, under "History" of the file.

## Good to know

- **Turn off the banner:** make its `message` empty, like this: `""`. Someone who closed it sees it again only when the message changes.
- **Turn off the pop-up:** make its `title` empty. It shows once to each visitor, and again when the title changes.
- **Buttons on the homepage:** each one is a line in `buttons` with a `label` and an `href`. Add as many as you like, or leave none: `"buttons": []`.
- **Links:** anything that leads to another website opens in a new tab by itself.
- **Order:** the menu, buttons, links and homepage sections show in the order they have in the file.
- **In `.json` files,** keep the quotes around words, and put a comma between entries but not after the last one. Change the words on the right of the colon, not the names on the left.
- **Every picture is `.webp`,** except `site/share.png`.

## What can't be changed here

These are in the code, in `src/`:

- Colours, fonts and layout
- The small icon in the browser tab
- A completely new page or section
- A few small words: "Made with" and "Built with" on projects, "Watch on YouTube" on videos that come from YouTube by themselves, "Skip to content" for keyboard users, and the subject of the contact form's emails

Passwords and keys are never kept in this folder, because anyone can read it on GitHub.
