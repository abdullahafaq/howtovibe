---
title: Pick a stack
description: Boring, proven default stacks for static sites, web apps with accounts, AI apps and mobile apps, and when to pick something else.
sidebar:
  order: 4
---

Your **stack** is the set of tools your app is built with: the language, the framework, the database, where it is hosted. Beginners lose weeks here, either by trying the newest thing or by letting the AI pick three things at once. This page gives you a sensible default for each kind of app, and says when to choose something else.

## The rule: choose boring

"Boring" here is a compliment. It means proven, popular and well documented. Boring tools are better for you because:

- **AI tools know them well.** They have seen huge amounts of code using them, so they make fewer mistakes.
- **Answers are easy to find.** Your error message has been asked about a thousand times already.
- **They are stable.** Fewer breaking changes while you build.

Two more rules that save you pain:

- **Fewest moving parts.** One app, one database, one host. Every extra service is another login, bill, outage and thing to learn.
- **Managed over do-it-yourself.** Let a provider run the database and sign-in for you. Never build your own login system: see [auth](/howtovibe/security/auth/).

## Decision table

| You are building | Default stack | Host | Pick something else when |
| --- | --- | --- | --- |
| A site that mostly shows content (portfolio, blog, docs, landing page) | Astro | Cloudflare Pages (or Netlify, or Vercel) | It is one page: plain HTML and CSS on GitHub Pages is fine |
| A web app people sign in to and save data in | Next.js + TypeScript + Supabase | Vercel | You already know Python (Django), Ruby (Rails) or PHP (Laravel) well |
| An AI app (chat, summarise, generate) | The web app stack + the Vercel AI SDK or the model provider's official SDK | Vercel | You know Python: FastAPI + the provider's Python SDK |
| A mobile app for the app stores | Expo (React Native) + TypeScript + Supabase | Expo's EAS for builds | It does not need the app stores: a responsive web app ships faster |
| An API other programs call | FastAPI (Python) or Hono (TypeScript) + Postgres | Render, Railway, Fly.io or Cloudflare Workers | The only client is your own web app: put the logic in the web app instead |
| A browser extension | WXT + TypeScript | Chrome Web Store | It is tiny: plain Manifest V3, no framework |

These are the same defaults [groundwork](/howtovibe/plan/plan-with-groundwork/) uses, and close to the choices in [specstarter](/howtovibe/plan/write-a-spec/)'s stack step.

## What the words mean

| Word | Plain meaning |
| --- | --- |
| Framework | A ready-made structure for an app, so you do not start from a blank file. Next.js and Astro are frameworks. |
| TypeScript | JavaScript with types: labels that say "this is a number", "this is a user". It catches many AI mistakes before you run anything. |
| Database | Where the app stores data so it survives a restart. **Postgres** is the most common proven choice. |
| Supabase | A service that gives you a Postgres database, sign-in and file storage, with a dashboard. |
| Host | The company whose computers run your app on the internet. |
| SDK | A package that makes it easy to talk to a service from your code. |

More in the [glossary](/howtovibe/reference/glossary/).

## The default web app, explained

Most "real" beginner projects are web apps with accounts, so here is why the default fits:

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js | Pages and server code in one project, so secrets can stay on the server |
| Language | TypeScript | The type checker catches the mistakes AI makes most often |
| Database | Supabase Postgres | Real Postgres, managed, with plain SQL migrations |
| Sign-in | Supabase Auth | Email, magic link and social sign-in built in |
| Access rules | Row Level Security | The database itself refuses rows a user should not see, even if your app code has a bug |
| Hosting | Vercel | Push to GitHub and it deploys, with a preview link for every change |
| Styling | Tailwind CSS | Fast, consistent styling that AI tools write well |

**A sensible alternative:** Cloudflare (Pages or Workers) is a strong host, especially for static sites and small apps, with a generous free tier. The [where to host](/howtovibe/ship/where-to-host/) page compares them.

## Things that change the answer

- **"I already know X."** The best reason to deviate. Do not learn a new language and a new framework while building your first real product.
- **Your course says so.** If your module requires Java or a specific database, use exactly that.
- **Money.** Free plans have rules. For example, Vercel's free Hobby plan is for personal, non-commercial use, and free Supabase projects can be paused after a stretch of inactivity. Plans change, so check the current pricing pages before you commit, and read [costs](/howtovibe/after-launch/costs/).
- **Heavy background work** (video processing, big imports) or **heavy real-time** (multiplayer games) need more than the default. Ask for help or keep it out of v1.

## Things to avoid as a beginner

- **Mixing stacks.** If the AI suggests adding Express next to Next.js, or MongoDB next to Supabase, say no. One of each.
- **The newest framework you saw on social media.** Wait a year.
- **A document database (like MongoDB or Firestore) for data with relationships** (users, groups, bookings). Postgres handles that better.
- **Running your own server** (a VPS) for your first app. You become responsible for updates, firewalls and backups.

## Write it down

Once you pick, write it in two places so the AI does not drift:

1. An ADR, `docs/architecture/adr/0002-<your-stack>.md`, with the reasons. See [ADRs](/howtovibe/plan/prd-design-architecture/).
2. The stack table in your `AGENTS.md`. See [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/).

Add one rule to `AGENTS.md`: "Ask before adding a new package or service, and say why." That one line stops most stack creep.

## Check yourself

- [ ] You know which row of the decision table your app fits.
- [ ] You have a reason for any choice that differs from the default.
- [ ] You checked the free plan rules for your host and database.
- [ ] Your stack is written down where the AI will read it.

## Next

[Plan with groundwork](/howtovibe/plan/plan-with-groundwork/)
