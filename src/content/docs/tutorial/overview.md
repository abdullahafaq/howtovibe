---
title: "Tutorial: build StudyBuddy"
description: Build and ship a real app with accounts, a database and access rules, step by step, using specstarter, groundwork and vibepatrol.
sidebar:
  order: 0
---

This tutorial takes one idea from a sentence to a live website. You will plan it, set up the repo, build features with an AI agent in small steps, lock down the database, scan it for leaks and deploy it. Every other section of howtovibe shows up here in practice.

The app is **StudyBuddy**: uni students book a library study pod and open the booking to people on the same course, who can join them. It is small, but it has the things that break real apps: accounts, private data, two people wanting the same thing at the same moment, and secrets that must stay secret.

## What you will build

By the end of step 8 you will have a live StudyBuddy where a student can:

- sign in with a link sent to their university email (no passwords),
- see the study pods and book one for 30 minutes to 2 hours,
- never double book a pod, even if two people tap the same slot at the same second,
- see and cancel their own bookings, and not see anyone else's private ones.

The full product also has onboarding, course pages and joining someone else's session. The tutorial builds the foundation and the first real features properly, then hands you the rest of the roadmap with ready-made prompts. That is how real projects work: the first 20% sets the pattern, and the other 80% repeats it.

:::note[Your code will not match mine]
An AI agent writes different code every run, even from the same prompt. So this tutorial never pretends to show "the" output. It shows the prompt, what you should see, and the key lines the code **must** contain (for example the access rules and the server-side sign-in check). Check for those, not for an exact match.
:::

## The stack

| Piece | Choice | What it does |
|---|---|---|
| App | [Next.js](https://nextjs.org) with TypeScript | Pages and server code in one project |
| Database and sign-in | [Supabase](https://supabase.com) | Postgres database, magic link sign-in, Row Level Security |
| Hosting | [Vercel](https://vercel.com) | Builds and serves the app from GitHub |
| Planning | [specstarter](https://abdullahafaq.github.io/specstarter/) and [groundwork](https://github.com/abdullahafaq/groundwork) | Spec, then the full set of kickoff docs |
| Safety scan | [vibepatrol](https://github.com/abdullahafaq/vibepatrol) | Catches leaked keys and missing access rules |

Why this stack is explained in [Pick a stack](/howtovibe/plan/pick-a-stack/). Cloudflare is a good alternative host, covered at the end of [step 8](/howtovibe/tutorial/08-deploy/).

## The eight steps

| Step | You do | Tool | Roughly |
|---|---|---|---|
| [1. Spec](/howtovibe/tutorial/01-spec/) | Turn the idea into a clean spec in six clicks | specstarter | 15 minutes |
| [2. Plan](/howtovibe/tutorial/02-plan/) | Get a PRD, design, architecture, threat model, infra plan and roadmap | groundwork | 1 to 2 hours |
| [3. Scaffold](/howtovibe/tutorial/03-scaffold/) | Create the app, push it to GitHub, check AGENTS.md and the folder map | groundwork, git | 1 hour |
| [4. Build loop](/howtovibe/tutorial/04-build-loop/) | Build your first feature with the prompt shape and small steps | your agent | 1 hour |
| [5. Database](/howtovibe/tutorial/05-database/) | Tables, migrations and Row Level Security in Supabase | Supabase CLI | 2 hours |
| [6. Auth](/howtovibe/tutorial/06-auth/) | Magic link sign-in, protected pages and booking with server checks | your agent | 2 to 3 hours |
| [7. Secure](/howtovibe/tutorial/07-secure/) | Scan, fix findings, add the scan to CI | vibepatrol | 1 hour |
| [8. Deploy](/howtovibe/tutorial/08-deploy/) | Production database, Vercel, domain, launch checklist | Vercel, Supabase | 1 to 2 hours |

Times are for a beginner going carefully. Spread it over a week of evenings if you like. Each step ends in a state that works, so you can stop anywhere.

## What you need before you start

- A computer set up as in [Set up your machine](/howtovibe/start/setup-your-machine/): a terminal, Node.js (current LTS), git and an editor.
- Free accounts on [GitHub](https://github.com), [Supabase](https://supabase.com) and [Vercel](https://vercel.com). Sign up to Vercel and Supabase with your GitHub account to keep things simple.
- A coding agent. The steps use [Claude Code](https://code.claude.com/docs) because groundwork is a Claude Code plugin, but the prompts work in Codex, Cursor and others. See [Pick your tools](/howtovibe/agents/pick-your-tools/).
- Comfort with the basic commands in [Terminal and git basics](/howtovibe/start/terminal-and-git-basics/).

You do **not** need to know SQL, TypeScript or how hosting works. Each step explains the parts you need.

## The finished plan, if you want to peek

groundwork ships a complete worked example of the planning docs for this exact app: [examples/studybuddy](https://github.com/abdullahafaq/groundwork/tree/main/examples/studybuddy). Your own run in step 2 will be worded differently, but the structure, ids (like `US-04` or `M0.3`) and decisions will be close. When this tutorial quotes the plan, it quotes that example.

## How to use this tutorial

1. Do the steps in order. Later steps assume earlier ones are done.
2. Copy prompts exactly the first time. Once you see how they are built, write your own.
3. Read every diff before you commit. Step 4 shows you how.
4. Tick the "Check yourself" list at the end of each step before moving on. If something is not ticked, go back now; it only gets harder later.

## Check yourself

- [ ] You can say in one sentence what StudyBuddy does and who it is for.
- [ ] You have GitHub, Supabase and Vercel accounts, and Node.js and git work in your terminal.
- [ ] Your coding agent opens and answers in a terminal or editor.
- [ ] You know the agent's code will differ from any example, and you will check for key lines instead.

## Next

[Step 1: write the spec with specstarter](/howtovibe/tutorial/01-spec/)
