---
title: Secrets and env vars
description: Where API keys belong, why public env prefixes leak them, and the .env and .gitignore setup every project needs.
sidebar:
  order: 2
---

A secret is anything that lets someone act as you: an API key, a database password, a login signing secret. This page shows where secrets live, how they reach your code, and the one prefix rule that causes most leaks in AI-built apps.

## Why it matters

Here is a story that happens every week. Someone builds an AI app with Cursor. The AI puts the OpenAI key in a React component to "get it working". The app ships. A few days later the key is found in the site's JavaScript, used to run someone else's workload, and the owner gets a bill for hundreds of pounds. Nothing was hacked. The key was just sitting there.

## The mental model

```text
Your laptop                          Your host (Vercel, Cloudflare...)
.env.local  ── never committed ──    Environment variables / secrets page
     │                                         │
     └──────────── read by ─────────────────────┘
                       │
           process.env.MY_KEY  (server code only)
```

- An **env variable** (environment variable) is a named setting your app reads when it runs, like `ANTHROPIC_API_KEY`. The value lives outside your code.
- On your machine, values live in a **`.env` file** (often `.env.local`). This file is never committed.
- In production, values live in your host's dashboard. See [Env vars in production](/howtovibe/ship/env-vars-in-production/).
- Your code only ever says `process.env.ANTHROPIC_API_KEY`. The real value is never in the code.

## The prefix rule

Some frameworks copy env variables into the browser bundle, but only ones with a special prefix:

| Framework | Public prefix | What it means |
|---|---|---|
| Next.js | `NEXT_PUBLIC_` | Copied into browser JavaScript at build time |
| Vite (React, Vue, Svelte) | `VITE_` | Copied into browser JavaScript at build time |
| Expo | `EXPO_PUBLIC_` | Shipped inside the mobile app |
| Astro, SvelteKit | `PUBLIC_` | Copied into browser JavaScript |
| Create React App | `REACT_APP_` | Copied into browser JavaScript |

So the rule is simple:

- **Public prefix:** only for values any visitor may see. Your Supabase URL, your Supabase publishable (anon) key, an analytics ID.
- **No prefix:** everything secret. Read it only in server code: API routes, server actions, server components, Workers, Edge Functions.

Bad:

```bash
# .env.local
NEXT_PUBLIC_OPENAI_API_KEY=sk-proj-••••••••9c1d
```

Good:

```bash
# .env.local
OPENAI_API_KEY=sk-proj-••••••••9c1d
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_••••••••7e21
```

:::danger[When the AI says "I added NEXT_PUBLIC_ and now it works"]
That usually means the key was needed in browser code, and the fix was to publish it. The right fix is to move the code that uses the key into a server route. vibepatrol flags this as VP002.
:::

## Set it up in five minutes

1. **Create `.env.local`** in your project root and put your real values in it.
2. **Make sure git ignores it.** Your `.gitignore` should contain at least:

   ```text
   node_modules/
   .env
   .env.*
   !.env.example
   ```

   The last line says "except `.env.example`", which you do want to commit.

3. **Create `.env.example`** with the same names and fake values, so others (and your AI agent) know which variables exist:

   ```bash
   # .env.example
   ANTHROPIC_API_KEY=your-anthropic-key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

4. **Check git really ignores it:**

   ```bash
   git check-ignore -v .env.local
   ```

   If this prints a line naming your `.gitignore`, you are safe. If it prints nothing, git is not ignoring the file.

5. **Check it was never committed:**

   ```bash
   git log --all --oneline -- .env .env.local
   ```

   Any output means it was committed at some point. Go to [I leaked a key](/howtovibe/security/i-leaked-a-key/).

6. **Read secrets only on the server:**

   ```ts
   // app/api/chat/route.ts (runs on the server)
   const apiKey = process.env.ANTHROPIC_API_KEY;
   if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");
   ```

## Tell your agent the rules

Put this in your [AGENTS.md](/howtovibe/structure/agents-md/) so every AI session follows it:

```md
## Secrets
- Never write a real key, token or password into any file.
- Secrets live in .env.local (gitignored) and in the host's dashboard.
- Never add NEXT_PUBLIC_ or VITE_ to a secret. If browser code needs a secret,
  create a server route instead.
- When adding a new env variable, also add it to .env.example with a fake value.
```

## Other places secrets hide

- **Screenshots and screen recordings.** Blur keys before you post.
- **AI chat logs.** Don't paste real keys into prompts. Use the variable name instead.
- **README files and notes.** vibepatrol scans Markdown for keys too.
- **Credential files** like `service-account.json` or `*.pem`. Keep them out of the project folder, or gitignore them (VP014).

## Done when

- `.env.local` exists, holds your real values, and `git check-ignore` confirms it is ignored.
- `.env.example` is committed with fake values.
- No secret has a public prefix.
- `npx vibepatrol` shows no VP001, VP002, VP003 or VP011 findings.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Supabase RLS](/howtovibe/security/supabase-rls/)
