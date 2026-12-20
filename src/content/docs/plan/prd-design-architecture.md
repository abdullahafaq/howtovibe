---
title: PRD, design and architecture docs
description: What a PRD, design doc, architecture doc, ADR, threat model and roadmap are, with a tiny example of each.
sidebar:
  order: 3
---

Professional teams write a small set of documents before they build. The names sound corporate, but each one is short and answers one question. This page explains them in plain words, with a tiny example of each for the same made-up app: **a study group app where students on a module make groups and post study sessions others can join**.

You do not have to write all of these for every project. [Why plan](/howtovibe/plan/why-plan/) has a table for how much you need. If you want them written for you, [groundwork](/howtovibe/plan/plan-with-groundwork/) interviews you and writes the lot.

## The set at a glance

| Document | The question it answers | Typical length |
| --- | --- | --- |
| PRD | What are we building, for whom, and what is not in v1? | 2 to 4 screens |
| Design doc | What does someone do, screen by screen, and what data does that need? | 3 to 6 screens |
| Architecture doc | Which tools, how do they fit together, and why? | 2 to 4 screens |
| ADR | Why did we make this one decision? | Half a screen each |
| Threat model | What could go wrong, and what stops it? | 2 to 4 screens |
| Roadmap | What are the milestones, and what is task 1? | 2 to 3 screens |

Each one reads the one before it. The design follows the PRD, the architecture follows the design, and so on. That is what keeps them consistent.

## PRD (product requirements document)

A PRD describes the **problem, the users and what version 1 must do**. It deliberately says nothing about frameworks or databases. Those come later.

```md
## Problem
Students on big modules can't find people to revise with. Course group chats have 400 people and messages get buried.

## Users
Undergraduates on one module, mostly on their phones.

## Must have (v1)
- Sign in with a university email
- Create a group for a module
- Post a study session (time, place) in a group
- Join or leave a session

## Not in v1
Chat, payments, other universities, native apps, notifications.

## Done when
20 students from one module use it in the first two weeks of term.
```

The **MVP** (minimum viable product) is the smallest version that solves the problem. The "Not in v1" list is what keeps it small.

## Design doc

The design turns the PRD into **flows, screens and data**. A flow is the steps someone takes to do one thing. The **data model** is the list of things the app stores, their fields, and how they link together.

```md
## Flow: join a session
1. Student opens a group page.
2. Sees upcoming sessions, soonest first.
3. Taps "Join". The button changes to "Leave".

## Screens
| Screen        | Empty state                        | Error state                |
| Group page    | "No sessions yet. Post the first." | "Couldn't load. Try again" |

## Data
- group: id, module_code, name, created_by
- session: id, group_id, starts_at, place, created_by
- attendee: session_id, user_id
```

Writing the empty and error states is a professional habit. AI tools usually only build the happy path (when everything works), so naming the other states in advance gets them built too.

## Architecture doc

The architecture says **which tools you use, how the parts talk to each other, and why**. For a small app it is often one diagram and one table.

```text
  phone browser ──▶ Next.js app (on Vercel) ──▶ Supabase (Postgres + Auth)
```

| Layer | Choice | Why |
| --- | --- | --- |
| App | Next.js | One codebase for pages and server code |
| Database and sign-in | Supabase | Managed Postgres with sign-in built in |
| Hosting | Vercel | Deploys from GitHub, free to start |

[Pick a stack](/howtovibe/plan/pick-a-stack/) helps you fill in this table.

## ADR (architecture decision record)

An ADR is a **one-page note of a single decision and why it was made**. You write one each time you make a choice that would be expensive to change: the stack, the database, how sign-in works. ADRs are numbered and never deleted. If you change your mind, you write a new one that replaces the old.

```md
# 0002. Use Supabase for the database and sign-in

Status: Accepted
Context: One developer, no budget, data has relationships (groups, sessions, attendees).
Decision: Supabase Postgres with Supabase Auth and Row Level Security.
Consequences: Access rules live in the database. We must write RLS policies for every table.
Alternatives: Firebase (no joins, rules in a separate language), own server (more to secure).
```

Why bother? Three months later you (or the AI) will ask "why didn't we just use X?". The ADR answers it in ten seconds, and stops the AI from quietly switching tools.

## Threat model

A threat model is a **list of what could go wrong, and what stops each thing**. For a beginner it is a short table, not a security audit.

| What could go wrong | How likely | Fix |
| --- | --- | --- |
| Someone reads every user's email by calling the database directly | High if unprotected | Row Level Security on every table |
| Someone joins a session as another user | Medium | The server takes the user from the session, never from the request |
| Someone spams thousands of fake sessions | Medium | Rate limit: 10 sessions per user per day |
| The database key leaks to GitHub | Medium | Keys only in environment variables; `.env` in `.gitignore` |

**Row Level Security (RLS)** is a database feature that checks, row by row, whether the current user is allowed to see or change it. You will meet it properly in [Supabase RLS](/howtovibe/security/supabase-rls/).

## Roadmap

The roadmap splits the work into **milestones** and **small tasks** with clear finish lines. The first milestone is almost always a **walking skeleton**: the thinnest version that works end to end and is deployed, before any real features.

```md
## M0: walking skeleton
- [ ] M0.1 Create the Next.js app, push to GitHub, CI green
- [ ] M0.2 Deploy to Vercel, page loads at the live URL
- [ ] M0.3 Sign in with email, see "Hello, <name>"

## M1: MVP
- [ ] M1.1 Create a group. Done when: it appears in the list after refresh.
```

Small tasks with a "done when" line are exactly what you hand to a coding agent, one at a time. That is the build loop from [small steps](/howtovibe/prompting/small-steps/).

## Where they live

Keep them in the repo, in a `docs/` folder, so the AI can read them:

```text
docs/
  product/PRD.md
  design/DESIGN.md
  architecture/ARCHITECTURE.md
  architecture/adr/0001-record-architecture-decisions.md
  security/THREAT-MODEL.md
  roadmap/ROADMAP.md
```

This is the same layout groundwork writes. Your `AGENTS.md` then points the AI at them. See [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/).

## Check yourself

- [ ] You can say in one sentence what each of the six documents is for.
- [ ] You know the PRD says what, and the architecture says how.
- [ ] You know what an MVP and a walking skeleton are.
- [ ] You know where these docs live in a repo, and why.

## Next

[Pick a stack](/howtovibe/plan/pick-a-stack/)
