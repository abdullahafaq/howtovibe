---
title: Launch checklist
description: The big pre-launch checklist. Go through it before you share your app with real users, and follow the links for anything you can't tick.
sidebar:
  order: 5
---

This is the list a careful engineer runs through before telling real people "it's live". Every item links to the page that explains it. You don't need to tick everything for a weekend project shown to three friends. You do need to tick the **Security** and **Money** sections before anyone else signs up.

How to use it: go top to bottom, tick what's true, and fix what isn't. Anything you decide to skip, write down in your README or `docs/HANDBOOK.md` with a reason. A known gap is fine. A forgotten one isn't.

:::tip
You can paste this whole list into your coding agent with: "Go through this checklist against this repo. For each item, say done, not done or can't tell, with the file or setting that proves it. Don't change anything yet." Then fix the gaps one at a time. See [Small steps](/howtovibe/prompting/small-steps/).
:::

## Plan and scope

- [ ] There's a short spec or PRD that says what v1 does and what it doesn't. ([Write a spec](/howtovibe/plan/write-a-spec/), [Plan with groundwork](/howtovibe/plan/plan-with-groundwork/))
- [ ] Everything on the "not in v1" list really is not in the app.
- [ ] The core flow works end to end for a brand new user: sign up, do the main thing, sign out, sign back in.

## Repo and structure

- [ ] The code is on GitHub, and `main` holds the version that's live. ([Git workflow](/howtovibe/structure/git-workflow/))
- [ ] The README says what the app is and how to run it locally.
- [ ] `AGENTS.md` (and `CLAUDE.md` if you use Claude Code) is up to date with the real stack and commands. ([AGENTS.md](/howtovibe/structure/agents-md/))
- [ ] The folder structure makes sense to someone new. ([Folder structure](/howtovibe/structure/folder-structure/), [Repo map](/howtovibe/structure/repo-map/))
- [ ] The lockfile is committed. ([Keep it updated](/howtovibe/after-launch/keep-it-updated/))

## Quality checks

- [ ] `lint`, `typecheck`, `test` and `build` all pass locally. ([Tests and checks](/howtovibe/structure/tests-and-checks/))
- [ ] CI runs the same checks on every push and pull request, and it's green. ([CI](/howtovibe/ship/ci/))
- [ ] You've read the diff of the last few agent changes yourself. ([Reviewing AI code](/howtovibe/prompting/reviewing-ai-code/))
- [ ] Every page has sensible empty, loading and error states.
- [ ] The app works on a phone-sized screen.

## Security

- [ ] `npx vibepatrol` shows no critical or high findings. ([Scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/), [vibepatrol](/howtovibe/toolkit/vibepatrol/))
- [ ] vibepatrol runs in CI and fails the build on high findings.
- [ ] No secrets in the code or the git history. `.env` files are gitignored. ([Secrets](/howtovibe/security/secrets/))
- [ ] No secret uses a public prefix such as `NEXT_PUBLIC_`, `VITE_` or `EXPO_PUBLIC_`. ([Secrets](/howtovibe/security/secrets/))
- [ ] Row Level Security is on for **every** table, with policies, and you've tested that user A can't read user B's data. ([Supabase RLS](/howtovibe/security/supabase-rls/))
- [ ] The Supabase service role (secret) key is only used in server code. ([Ship: Supabase](/howtovibe/ship/supabase/))
- [ ] Sign-in uses a real auth provider, and every server action or API route checks who the user is. ([Auth](/howtovibe/security/auth/))
- [ ] AI calls happen on the server, with rate limits per user. ([AI features](/howtovibe/security/ai-features/))
- [ ] You've walked through the common leaks and know which apply to you. ([The big ten](/howtovibe/security/the-big-ten/))
- [ ] You know the first three steps if a key leaks. ([I leaked a key](/howtovibe/security/i-leaked-a-key/))
- [ ] Dependabot alerts are on. ([Keep it updated](/howtovibe/after-launch/keep-it-updated/))

## Hosting and environment

- [ ] The app is deployed to production from `main`, not from your laptop. ([Where to host](/howtovibe/ship/where-to-host/), [Vercel](/howtovibe/ship/vercel/), [Cloudflare](/howtovibe/ship/cloudflare/))
- [ ] Production env vars are set in the host's dashboard, separately from preview and local. ([Env vars in production](/howtovibe/ship/env-vars-in-production/))
- [ ] Production uses its own database (not the one you test with), or you understand the risk if not. ([Ship: Supabase](/howtovibe/ship/supabase/))
- [ ] Database changes come from migration files in git, not dashboard clicks. ([Ship: Supabase](/howtovibe/ship/supabase/))
- [ ] Your domain points at the app and HTTPS works (the padlock shows). ([Domains](/howtovibe/ship/domains/))
- [ ] Auth redirect URLs (in Supabase or your auth provider) include your real domain, not just `localhost`.
- [ ] Sign-up emails arrive, and don't land in spam.

## Money

- [ ] Every AI provider has a hard monthly spend limit. ([Costs](/howtovibe/after-launch/costs/))
- [ ] Auto-reload on AI credits is off or capped.
- [ ] Host and database have a spend cap or budget alert. ([Costs](/howtovibe/after-launch/costs/))
- [ ] You've checked the free tier rules that apply to you (idle pausing, non-commercial use).
- [ ] Your coding-tool spending is under control too. ([Costs and limits](/howtovibe/agents/costs-and-limits/))

## Running it

- [ ] Error tracking is set up and a test error reached you. ([Monitoring](/howtovibe/after-launch/monitoring/))
- [ ] An uptime monitor watches the site and a health route.
- [ ] You know where the logs are.
- [ ] You've made a database backup and restored it once. ([Backups](/howtovibe/after-launch/backups/))
- [ ] You know how to roll back a bad deploy (redeploy the previous version in your host's dashboard, or revert the commit).
- [ ] `docs/infra/INFRA.md` (or your README) lists where monitoring, logs, backups and billing live.

## People and legal basics

- [ ] There's a short privacy notice saying what you collect, why, and who processes it (your host, database, error tracker, AI provider).
- [ ] Users can delete their account, or at least ask you to by email.
- [ ] You only collect the personal data you need.
- [ ] If the app handles payments, health data or children's data, you've had someone experienced review it. A checklist isn't enough there.

## After you launch

- [ ] Watch errors and logs closely for the first few days.
- [ ] Merge Dependabot PRs regularly. ([Keep it updated](/howtovibe/after-launch/keep-it-updated/))
- [ ] Start a `CHANGELOG.md` and add to it with each release.
- [ ] Put a monthly reminder in your calendar: billing pages, `npm audit`, `npx vibepatrol`, backups.

## Done when

Every box in **Security** and **Money** is ticked, every other unticked box has a written reason, and you'd be comfortable if a stranger tried to break your app tomorrow.

Want to see this list used on a real app? The tutorial ends with it.

## Next

[Build one app, start to finish](/howtovibe/tutorial/overview/)
