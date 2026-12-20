---
title: Cloudflare
description: Deploy a site or app to Cloudflare Workers with wrangler, store secrets safely, and know what D1, R2 and KV are.
sidebar:
  order: 2
---

Cloudflare runs your code on servers all over the world and also handles domains and DNS. This page shows how to deploy a new app, where to put secrets, and what the storage products are.

## Why it matters

Cloudflare is a good default for static sites and small server code, and your domain can live in the same dashboard. The mistake to avoid: putting a secret in your config file, where it is plain text and ends up in git.

## Workers or Pages?

Cloudflare has two products with a similar job: **Pages** (older, for sites) and **Workers** (code that runs on Cloudflare, which can also serve a static site). Cloudflare's own migration guide shows Workers has the broader feature set and moves you from `wrangler pages deploy` to `wrangler deploy` ([Pages to Workers guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/)).

My advice: for a **new** app, start with Workers using static assets, unless a tutorial you follow specifically says Pages. Check Cloudflare's current guidance before you start, as this moves.

## Deploy with wrangler

**wrangler** is Cloudflare's command-line tool.

1. Make a free Cloudflare account.
2. From your project folder, create or set up a project. The quickest start is Cloudflare's own scaffold:

   ```bash
   npm create cloudflare@latest
   ```

3. Log in once:

   ```bash
   npx wrangler login
   ```

4. Deploy:

   ```bash
   npx wrangler deploy
   ```

5. Wrangler prints the live address, which ends in `workers.dev`.

You can also connect your GitHub repo in the Cloudflare dashboard so every push deploys. Follow the dashboard steps in the [Workers docs](https://developers.cloudflare.com/workers/).

## Secrets and env vars

Cloudflare has two kinds of setting:

| Kind | Where it lives | Use for |
|---|---|---|
| **Var** | Plain text in your wrangler config | Non-secret settings, like a public URL |
| **Secret** | Stored encrypted by Cloudflare, hidden after you set it | API keys, tokens, passwords |

Set a secret from the terminal. Wrangler asks you to type the value, so it never goes into your shell history or a file:

```bash
npx wrangler secret put ANTHROPIC_API_KEY
```

For local development, put values in a `.dev.vars` file next to your wrangler config:

```bash
# .dev.vars
ANTHROPIC_API_KEY=your-local-test-key
```

Then add `.dev.vars*` and `.env*` to `.gitignore`. Check with `git check-ignore -v .dev.vars`. More in [Secrets](/howtovibe/security/secrets/) and [Env vars in production](/howtovibe/ship/env-vars-in-production/). Details: [Workers secrets](https://developers.cloudflare.com/workers/configuration/secrets/).

## The storage products in one line each

| Product | What it is |
|---|---|
| D1 | A SQL database (SQLite style) for your Worker |
| R2 | File and image storage, like a folder in the cloud |
| KV | A simple key-value store for small, read-often data like settings or caches |

If you already chose Supabase for your data, you may not need these. See [Supabase](/howtovibe/ship/supabase/). At the time of writing (December 2026), free limits and prices change, so check the [Cloudflare pricing page](https://www.cloudflare.com/plans/developer-platform/).

## Done when

- `npx wrangler deploy` gives you a live address.
- Secrets were set with `wrangler secret put`, not typed into a config file.
- `.dev.vars` is git-ignored.
- `npx vibepatrol` shows no secret findings.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Vercel](/howtovibe/ship/vercel/)
