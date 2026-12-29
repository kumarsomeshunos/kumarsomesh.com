Someone always pays for dinner, and someone always forgets. Dutch remembers. It's an expense splitting app for friends, flatmates and travel groups: add what you spent, split it in one of six ways, see who owes what and settle up. It installs from the browser, so there's no app store involved.

## Screenshots

![The Dutch dashboard with the total balance and recent expenses.](the-dutch-dashboard-with-the-total.webp)
![The list of expenses in Dutch, with category filters.](the-list-of-expenses-in-dutch.webp)
![The account page in Dutch, with email notifications turned on.](the-account-page-in-dutch-with.webp)
![The friends page in Dutch before anyone is added.](the-friends-page-in-dutch-before.webp)
![The form for adding an expense in Dutch.](the-form-for-adding-an-expense.webp)

## Features

- **Six split modes**: equal, exact amounts, percentages, shares, itemised, and adjustment
- **Groups**: create named groups with emoji, add members, and track group-level balances
- **Friends**: bilateral friendship model with per-pair balance tracking and UPI deep links for payments
- **Guest contacts**: add people who don't have an account; they appear in splits and receive email notifications
- **Expense media**: attach photos and PDFs (receipts, invoices) to any expense via Cloudflare R2
- **Email notifications**: participants are emailed when an expense is created, edited, or deleted, with a full split breakdown
- **Settlements**: record payments between any two participants; balances update in real time
- **Activity feed**: full audit log of every expense, settlement, and membership change
- **Offline-first**: mutations queue to IndexedDB when offline and sync automatically on reconnect via Background Sync
- **Installable PWA**: add to home screen on iOS, Android, and desktop; works like a native app

## Technical highlights

- Built with **Next.js App Router**: server components by default, client components only where needed
- **Drizzle ORM** on **Neon serverless Postgres**: type-safe queries, no magic
- **Email OTP auth**: no passwords, no OAuth; 6-digit codes via Resend, session tokens SHA-256 hashed in the DB
- **IP-based rate limiting** on all auth endpoints, full HTTP security headers (CSP, HSTS, X-Frame-Options)
- **Offline queue**: IndexedDB-backed mutation queue replays on reconnect; Background Sync fires even after the app is closed (Chrome/Android)
- Deployed on **Vercel** with edge middleware for auth
