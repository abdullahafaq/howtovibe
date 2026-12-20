---
title: Supabase
description: Set up a Supabase project, pick the right keys, manage the database with migrations, turn RLS on, and understand pausing and backups.
sidebar:
  order: 4
---

Supabase gives you a Postgres database, user logins and file storage without running servers. It is the backend half of the default stack on [Where to host](/howtovibe/ship/where-to-host/).

## Why it matters

Supabase lets your browser talk to the database directly, so the keys and the security rules matter more than anywhere else. Get them wrong and anyone can read your users' data.

## 1. Create the project

1. Make a Supabase account and choose **New project**.
2. Pick a name, a region close to your users and a strong database password. Save the password in a password manager, not in your code.
3. Wait a minute while it sets up.

## 2. Know your keys

| Key | Where it can live | Notes |
|---|---|---|
| Project URL | Browser and server | Public |
| **Publishable key** (`sb_publishable_...`) | Browser and server | Safe in the browser **only if RLS is on** |
| **Secret key** (`sb_secret_...`) | **Server only** | Skips RLS. Never in browser code |
| Legacy `anon` key | Same as publishable | Older projects |
| Legacy `service_role` key | Same as secret | Older projects. vibepatrol flags it in browser code as VP006 |

Examples only look like this, never real ones: `sb_publishable_••••••••7e21`. Find your own under **Project Settings, API Keys**. Read the [API keys docs](https://supabase.com/docs/guides/api/api-keys).

In your env vars:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SECRET_KEY=your-secret-key
```

Only the first two have the public prefix. The secret key does not. See [Secrets](/howtovibe/security/secrets/).

## 3. Use migrations, not clicking

A **migration** is a small SQL file that changes your database. Keeping them in git means you can rebuild the database anywhere and review each change. The Supabase CLI does this:

```bash
npx supabase init
npx supabase login
npx supabase link --project-ref your-project-ref
npx supabase migration new create_notes
```

The last command makes an empty file in `supabase/migrations/`. Put your SQL in it (see [Supabase RLS](/howtovibe/security/supabase-rls/) for examples), then push it to the live project:

```bash
npx supabase db push
```

Your project ref is in the dashboard URL and under project settings. Check the [CLI docs](https://supabase.com/docs/guides/local-development/cli/getting-started) for local development with `supabase start`.

## 4. RLS on, every table

Every table in `public` needs Row Level Security enabled, plus policies. Without it the publishable key reads everything. Follow [Supabase RLS](/howtovibe/security/supabase-rls/), then run:

```bash
npx vibepatrol
```

Rule VP005 flags any table in your migrations created without RLS. Also check the **Security Advisor** in the dashboard.

## 5. Free projects pause, and backups

At the time of writing (December 2026), Supabase's docs say Free plan projects are paused after a period of low activity (about a week), while paid plans are not. A paused project can be restored from the dashboard for a limited time. Do not run something real on a free project you rarely open. See [Project pausing](https://supabase.com/docs/guides/platform/free-project-pausing).

Backups depend on your plan. Check the [pricing page](https://supabase.com/pricing) for what your plan includes. Even so, keep your schema in migrations, and see [Backups](/howtovibe/after-launch/backups/).

Use **two projects**: one for development and one for production, so tests never touch real users. See [Env vars in production](/howtovibe/ship/env-vars-in-production/).

## Done when

- The project exists and the secret key is only in server env vars.
- Your schema is in `supabase/migrations/` and pushed with `db push`.
- RLS is on for every table and the Security Advisor is clean.
- You know your plan's pausing and backup rules.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Domains](/howtovibe/ship/domains/)
