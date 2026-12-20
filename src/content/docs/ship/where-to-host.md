---
title: Where to host
description: A plain decision table for hosting your app on Cloudflare, Vercel, Netlify, Supabase, Railway, Fly or Render, with a sensible default.
sidebar:
  order: 1
---

**Hosting** means a computer that is always on and serves your app to visitors. You do not run it yourself: you give a company your code and they run it. This page helps you pick one without reading ten pricing pages.

## Why it matters

Hosts differ in what they are good at, how they bill, and what happens when you go over a free limit. Picking one that fits your app stops you rewriting things later or getting a surprise bill. See also [Costs](/howtovibe/after-launch/costs/).

## The sensible default

For a first app, pick **one frontend host** and **Supabase** for the database and logins:

- Next.js app: [Vercel](/howtovibe/ship/vercel/) is the easiest, because the same company makes Next.js.
- Static site, Astro, or you want cheap and fast worldwide: [Cloudflare](/howtovibe/ship/cloudflare/).
- Database, auth and file storage: [Supabase](/howtovibe/ship/supabase/).

This is the stack the [StudyBuddy tutorial](/howtovibe/tutorial/overview/) uses.

## Decision table

| Host | Good for | Watch out for |
|---|---|---|
| Cloudflare | Static sites, Workers (small server code), cheap global speed, a domain and DNS in one place | Workers run in a special environment, so some Node-only packages need care |
| Vercel | Next.js apps, instant preview links for every branch | The free Hobby plan is for personal, non-commercial use. Check usage limits before launch |
| Netlify | Static sites and front-end frameworks, forms, previews | Similar shape to Vercel. Check current plan limits |
| Supabase | Postgres database, logins, file storage, small server functions | It is a backend, not a place to host your whole website. Free projects can pause when unused |
| Railway, Fly.io, Render | Apps that need a long-running server, a background worker or a custom Docker setup | More to set up. Usage-based bills can grow, so set limits |

Prices and free limits change often. At the time of writing (December 2026), always check each host's pricing page before you commit:

- [Cloudflare pricing](https://www.cloudflare.com/plans/developer-platform/)
- [Vercel pricing](https://vercel.com/pricing)
- [Netlify pricing](https://www.netlify.com/pricing/)
- [Supabase pricing](https://supabase.com/pricing)

## Which one should I pick?

Ask these in order:

1. **Is it just pages, no accounts or database?** Cloudflare, Vercel or Netlify all work. Pick the one you know.
2. **Does it need accounts and data?** Add Supabase (or another database provider) to whichever frontend host you chose.
3. **Does it need something running all the time**, like a queue or a worker that never sleeps? Look at Railway, Fly.io or Render.
4. **Is it a business with paying customers?** Read the plan terms first. A free hobby plan may not allow commercial use.

:::tip
Do not agonise. You can move later. Keep your code free of host-specific tricks where you can, and your secrets in env vars ([Secrets](/howtovibe/security/secrets/)), and moving is a weekend, not a rewrite.
:::

## Done when

- You picked a frontend host and, if you need data, a database.
- You read the current free-plan terms and limits on their pricing pages.
- You know which one you will set up next.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Cloudflare](/howtovibe/ship/cloudflare/)
