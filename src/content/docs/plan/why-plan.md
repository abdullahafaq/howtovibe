---
title: Why plan before you build
description: Why ten minutes of planning saves days of fixing, what a plan actually contains, and how much planning your project needs.
sidebar:
  order: 1
---

When you can get a working app from one sentence, planning feels like a waste of time. It is not. Planning is the cheapest place to fix a mistake. This page explains why, and how much of it you actually need.

## The cost of a mistake goes up over time

A wrong decision costs almost nothing to fix while it is still a sentence in a document. It costs a lot more once there is code built on top of it.

| When you catch it | What fixing it looks like |
| --- | --- |
| In the plan | Change one sentence |
| During the first feature | Rewrite a few files |
| Halfway through | Rewrite the database and every page that uses it |
| After launch | All of the above, plus moving real users' data without losing any |

AI makes building faster, but it does not make this curve flatter. If anything it makes it steeper, because the AI builds a lot of code very quickly on top of whatever it assumed.

## What goes wrong without a plan

Give an AI "make me a study group app" and it has to guess dozens of things. Who signs in? Can anyone see every group? Is there a chat? Payments? An admin panel? It usually guesses **big**, because big looks impressive. Then:

- **Scope creep.** Features you never asked for, each with its own bugs.
- **Drift.** Next session, it guesses differently, and the app ends up with two styles of everything.
- **The wrong data model.** The database is designed for the guessed app, not yours. Fixing it later touches every page.
- **Missing safety basics.** Nobody said "users can only see their own data", so nothing enforces it.
- **No finish line.** Without a written "version 1 is done when...", it never ships.

## What a plan is

A plan answers a few questions in writing, before any code exists:

1. **What** is it, in one or two sentences?
2. **Who** is it for, and do they sign in?
3. **Which pages** does it have?
4. **What data** does it store, and who can see each bit?
5. **What stack** (set of tools) is it built with, and why?
6. **What is out of scope** for version 1?
7. **How should the AI work?** Small steps, ask before guessing, check in after each page.
8. **What could go wrong** (security, cost), and what stops it?
9. **What is task 1?**

Questions 1 to 7 are a **spec**: one page, a few minutes. Questions 8 and 9 and the deeper versions of the rest are the **planning docs** professionals write: a PRD, a design, an architecture, a threat model and a roadmap. [PRD, design and architecture](/howtovibe/plan/prd-design-architecture/) explains each one with a tiny example.

:::tip[The most useful question]
"What are we NOT building?" is the one beginners skip and the one that saves the most time. AI tools overbuild by default. A written "not in v1" list is how you stop them.
:::

## How much planning do you need?

| Your project | What to write | Tool |
| --- | --- | --- |
| A quick experiment for yourself | A spec, five minutes | [specstarter](/howtovibe/plan/write-a-spec/) |
| A uni project or portfolio piece | A spec plus a stack choice and a short roadmap | specstarter, then [pick a stack](/howtovibe/plan/pick-a-stack/) |
| An app real people sign in to and trust with data | The full set: PRD, design, architecture, threat model, infra plan, roadmap | [groundwork](/howtovibe/plan/plan-with-groundwork/) |

You can always start small and add more later. groundwork, for example, can run a single phase (just a threat model) on a project you already started.

## A plan is for the AI too

This is the part that is new with AI tools. A written plan is not only for you. Coding agents read files in your repo. If the plan lives in the repo (in `docs/` and in an `AGENTS.md` file), every new session starts by reading the same decisions, instead of guessing again. That is how you stop drift. [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/) shows how.

## Planning is not

- **A 40-page document.** Every planning doc in this course fits on a few screens.
- **Set in stone.** You will change your mind. The point is to change it on purpose, in writing, so the AI changes with you.
- **Something only big companies do.** The size scales down. A solo student project needs the same questions, answered in fewer words.

## Check yourself

- [ ] You can explain why a mistake in the plan is cheaper than a mistake in the code.
- [ ] You know the difference between a spec and the fuller planning docs.
- [ ] You have decided how much planning your own project needs.

## Next

[Write a spec with specstarter](/howtovibe/plan/write-a-spec/)
