---
title: Costs
description: Avoid bill shock. Spending caps and alerts on Vercel, Cloudflare, Supabase, OpenAI and Anthropic, plus the free tier traps that catch beginners.
sidebar:
  order: 3
---

Most beginner apps cost nothing to run. The danger isn't the normal bill, it's the surprise one: a leaked AI key, a loop that calls an API ten thousand times, or a post that goes viral on a pay-as-you-go plan. This page shows you how to put a ceiling on every account that can charge you.

## Why it matters

Bill shock stories nearly always follow the same pattern:

1. Someone adds a card to a provider "just in case".
2. Usage-based billing is on, with no cap.
3. Something goes wrong at 3am: a key leaks to GitHub, a bot hammers a form, or a bug retries forever.
4. They wake up to a bill bigger than their rent.

The fix takes about 20 minutes: for every service with your card on it, set a **spend cap** (a hard limit that stops usage) or at least a **budget alert** (an email when spending passes a number). Caps stop the damage. Alerts only tell you about it.

## The two settings to know

| Setting | What it does | Use it for |
|---|---|---|
| **Hard limit / spend cap** | Stops the service (or blocks requests) when you hit the number. Your app may break, but your bank account doesn't. | Anything where a bug or leak could run up costs: AI APIs above all. |
| **Budget alert** | Emails you at 50%, 75%, 100% or similar. Doesn't stop anything. | Everything else, so you notice trends early. |

A sensible default: hard limits on AI APIs, alerts everywhere, and a monthly calendar reminder to look at every billing page.

## Provider by provider

All of this is at the time of writing (December 2026). Billing settings change often, so follow the links to the official pages before you rely on them.

### Anthropic (Claude API)

- The API is paid with **prepaid credits**. You buy credits upfront, and usage draws them down. **Auto-reload** (topping up automatically when you run low) is optional: leave it off while you're learning. See [Anthropic's billing article](https://support.claude.com/en/articles/8977456).
- Every organisation has a monthly spend cap set by its usage tier. You can set **your own lower monthly limit** under [Spend limits in the Claude Console](https://platform.claude.com/spending/spend-limits). When you hit it, requests fail until the next month or until you raise it. Details in the [rate limits docs](https://platform.claude.com/docs/en/api/rate-limits).
- You can also set limits per **workspace**, so a test project can't eat your whole budget.

### OpenAI

- Prepaid billing works the same way: buy credits, and auto recharge is optional. OpenAI warns that the balance is **not** an instant cut-off, so you can go slightly negative. See [prepaid billing](https://help.openai.com/en/articles/8264644-how-can-i-set-up-prepaid-billing).
- Each **project** can have a monthly budget. By default it only monitors spend. Turn on **Enforce a hard limit** if you want requests to fail once the budget is reached. You can also set a monthly limit on a single API key. See [managing projects](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform).

### Vercel

- The free **Hobby** plan has no billing. If you go over its included usage, you usually have to wait 30 days before you can use that feature again (see the [Hobby plan docs](https://vercel.com/docs/plans/hobby)). Hobby is for personal, non-commercial projects only (see the [fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)).
- On **Pro**, use [Spend Management](https://vercel.com/docs/spend-management): add a budget, and turn on **Pause production deployments** if you want a real cap. Without that toggle, a budget only sends notifications. Vercel checks spend every few minutes, so set the budget a bit below your true maximum.
- AI Gateway spend has its own separate budgets.

### Cloudflare

- The **Workers Free** plan has daily limits (100,000 requests a day at the time of writing). Over the limit, requests fail rather than cost you money.
- **Workers Paid** starts at $5 a month with usage on top. Cloudflare offers a **spending limit** that blocks new Worker requests once you reach it, and separate billing email alerts. See [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/).
- Static files on Pages and Workers static assets are free and unlimited at the time of writing.

### Supabase

- The **Free** plan doesn't charge you. You get two free projects, and projects with very little activity are paused after about a week (you get an email first). See [project pausing](https://supabase.com/docs/guides/platform/free-project-pausing).
- On **Pro**, the [Spend Cap](https://supabase.com/docs/guides/platform/cost-control) stops you being charged for going over the included quota on things like database size, egress and monthly active users. Keep it **on** unless you have a reason. It doesn't cover everything: compute upgrades, Point-in-Time Recovery, custom domains and some add-ons are billed regardless.

## Free tier traps

Free tiers are great for learning. Read the small print before real users depend on you:

| Trap | What happens | What to do |
|---|---|---|
| Idle pausing | Supabase free projects pause after about a week of low activity. Your app shows errors. | Restore from the dashboard, or move to a paid plan once people rely on it. |
| Non-commercial rules | Vercel Hobby is for personal, non-commercial use. Selling something on it breaks the terms. | Move to Pro (or another host) before you charge money. |
| Card on file, no cap | The provider is free until you add a card, then usage-based billing quietly starts. | Set the cap or alert the same day you add the card. |
| Hard limits break your app | A cap that kicks in means errors for users. | That's the trade. Pair caps with [monitoring](/howtovibe/after-launch/monitoring/) so you notice. |
| AI calls from the browser | Anyone can copy your key and spend your credits. | Keep AI keys on the server. See [AI features](/howtovibe/security/ai-features/). |
| No rate limit on AI routes | One user (or bot) can call your AI endpoint thousands of times. | Rate limit per user. See [AI features](/howtovibe/security/ai-features/). |

## Your coding tools cost money too

This page is about your **app's** bills. Your AI coding tools (Claude Code, Codex, Cursor and friends) are a separate cost. Subscriptions are usually safer for beginners than pay-per-token API keys. See [Costs and limits](/howtovibe/agents/costs-and-limits/).

## A 20-minute cost check

1. List every service that has your card: host, database, AI APIs, domain registrar, email provider.
2. For each one, open the billing page and set a cap or an alert. Write the number down.
3. Turn off auto-reload or auto-recharge on AI credits, or give it a monthly maximum.
4. Put the list, with links, in `docs/infra/INFRA.md`. groundwork's infra phase includes a cost table at 0, 100 and 10,000 users that's a good place for it.
5. Add a monthly calendar reminder to glance at each billing page.

If a key leaks, a cap limits the damage but doesn't fix it. Go straight to [I leaked a key](/howtovibe/security/i-leaked-a-key/).

## Check yourself

- [ ] Every AI provider has a hard monthly limit you chose.
- [ ] Auto-reload is off, or capped.
- [ ] Your host and database have either a spend cap or a budget alert.
- [ ] You know which free tier rules apply to your app (idle pausing, non-commercial use).
- [ ] The list of paid services and their limits is written down.

## Next

[Keep it updated](/howtovibe/after-launch/keep-it-updated/)
