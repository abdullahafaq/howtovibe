---
title: The big ten
description: The ten ways vibe-coded apps leak keys, data and money most often, and which vibepatrol rule catches each one.
sidebar:
  order: 1
---

Most security disasters in AI-built apps are not clever hacks. They are the same ten boring mistakes, made again and again, because the AI wrote code that worked and nobody looked twice. Learn these ten and you are ahead of most people shipping apps today.

Each one below says what goes wrong, and whether [vibepatrol](/howtovibe/toolkit/vibepatrol/) (the free scanner from this course) can spot it for you. Where a rule matches, its ID is listed, so you can run `npx vibepatrol explain VP005` (or any other ID) for the full story.

## The list

| # | Mistake | What happens | vibepatrol rule |
|---|---|---|---|
| 1 | A secret key written straight into the code | Anyone who sees the code can use the key as you | VP001 |
| 2 | A secret in a public env variable (`NEXT_PUBLIC_`, `VITE_`) | The key is copied into the JavaScript every visitor downloads | VP002 |
| 3 | `.env` committed to GitHub | Bots scrape new commits for keys within minutes | VP003, VP011 |
| 4 | An AI API called straight from the browser | Visitors copy your AI key and run up your bill | VP004 |
| 5 | Supabase tables with Row Level Security off | Anyone with your site URL can read or delete every row | VP005 |
| 6 | The Supabase service role (secret) key in browser code | A master key that skips every rule, handed to every visitor | VP006 |
| 7 | Firebase rules left in "test mode" | Anyone on the internet can read and overwrite the database | VP007 |
| 8 | Login checks only in the browser | Users skip the check and call your API directly | Not detectable by a scanner |
| 9 | User input glued into SQL or HTML | SQL injection and cross-site scripting (XSS) | VP009, VP010 |
| 10 | No limits on anything that costs money | One script, one night, one huge bill | Not detectable by a scanner |

vibepatrol also has rules for a few extra problems that fit under these: CORS open to every website (VP008), weak or hardcoded login secrets (VP012), debug mode left on (VP013) and private key or credentials files sitting in your project (VP014).

## What each one means, in plain words

**1. Hardcoded secrets.** A secret key (sometimes called an API key) is a password that lets code use a paid service, like Anthropic, OpenAI or Stripe. If it is typed into a source file, it is in git forever and in every copy of the repo. Fix: [keep secrets in env variables](/howtovibe/security/secrets/).

**2. Public env prefixes.** An env variable (environment variable) is a setting your app reads when it runs, kept outside the code. Frameworks have a special prefix that means "put this in the browser": `NEXT_PUBLIC_` in Next.js, `VITE_` in Vite. When an AI says "it works now, I added `NEXT_PUBLIC_`", it may have just published your key. See [Secrets and env vars](/howtovibe/security/secrets/).

**3. Committed `.env` files.** A `.env` file holds your real keys on your machine. A `.gitignore` file tells git which files never to save. If `.env` is not in `.gitignore`, one `git add .` sends it to GitHub. Deleting it later does not help, because it stays in the history.

**4. AI calls from the browser.** To call an AI model from the browser, the browser needs your key, so every visitor gets it. The official SDKs make you type `dangerouslyAllowBrowser: true` to even try. Fix: call the model from your own server route. See [AI features](/howtovibe/security/ai-features/).

**5. Row Level Security off.** Supabase lets the browser talk to your database directly. That is safe only when Row Level Security (RLS) decides which rows each user may see. Without it, your public key opens every table. See [Supabase RLS](/howtovibe/security/supabase-rls/).

**6. Service role key in the browser.** Supabase has a public key for the browser and a secret key for servers. The secret one (called `service_role` in older projects) skips RLS completely. It must never be in browser code.

**7. Open Firebase rules.** Firebase's "test mode" rules let anyone read and write everything until a date you forgot about. Your Firebase web config is public by design, so the rules are the only lock on the door.

**8. Checks only in the browser.** Hiding the "Delete" button for non-admins is not security. Anyone can open the browser's developer tools, or call your API with a script. Every "is this person allowed?" check must run on the server. A scanner reads code; it cannot tell if your logic is right. See [Auth](/howtovibe/security/auth/).

**9. Injection.** If user text goes straight into an SQL query, a user can type SQL and change the query (SQL injection). If user text goes into the page as raw HTML, a user can add a script that runs in other people's browsers (XSS). Use query parameters and render text as text.

**10. No spending limits.** AI APIs, image generation, email sending and SMS all cost money per call. If anyone can trigger them as often as they like, someone eventually will. Add rate limits and set spending caps at every provider.

## How to use this page

1. Run the scanner on your project now:

   ```bash
   npx vibepatrol
   ```

2. Fix anything **critical** before you deploy again. The full walk-through is in [Scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/).
3. Check numbers 8 and 10 by hand, because no scanner can. Ask yourself: "If someone skipped my frontend and called my API directly, what could they do?"

:::caution[A clean scan is not an audit]
vibepatrol catches a specific list of common, costly mistakes. It does not prove your app is safe. If you handle payments, health data or anything sensitive, get a review from someone who does this for a living.
:::

## Check yourself

- You can explain, in one sentence each, why a public env prefix and a missing RLS policy are dangerous.
- `npx vibepatrol` shows no critical or high findings.
- Every API route that changes data checks who the user is, on the server.
- Every paid API you use has a spending limit set.

New words on this page are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Secrets and env vars](/howtovibe/security/secrets/)
