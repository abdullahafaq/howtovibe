---
title: The path from idea to running app
description: The whole pipeline in one page, from idea to spec, plan, structure, build, check, ship and run, and which tool fits where.
sidebar:
  order: 3
---

Every app you build with AI goes through the same steps, whether you notice them or not. If you skip one, you usually pay for it later. This page shows the whole path on one screen, so the rest of the course has somewhere to hang.

## The pipeline

```text
  idea
   │
   ▼
  1. spec ........ what are we building, for whom, and what not?   (specstarter)
   │
   ▼
  2. plan ........ PRD, design, stack, threats, infra, roadmap      (groundwork)
   │
   ▼
  3. structure ... folders, AGENTS.md, git, tests                   (groundwork scaffold + map)
   │
   ▼
  4. build loop .. small prompt → change → run → review → commit    (your coding agent)
   │      ▲
   │      └──── repeat for every task
   ▼
  5. check ....... scan for leaked keys and open data               (vibepatrol)
   │
   ▼
  6. ship ........ host, database, domain, CI
   │
   ▼
  7. run ......... monitoring, backups, costs, updates
```

## Each step in one paragraph

**1. Spec.** A spec is a short written description of the app: what it does, who uses it, its pages, the data it stores, the stack (the set of tools it is built with) and, most importantly, what you are *not* building yet. It is the difference between "make me an app" and a brief the AI can actually follow. [Write a spec](/howtovibe/plan/write-a-spec/).

**2. Plan.** For anything bigger than a weekend project, a few more documents help: a product brief, a design, an architecture with the reasons for your choices, a list of what could go wrong, and a roadmap of small tasks. They sound corporate, but each one is short and stops a specific kind of mess. [Why plan](/howtovibe/plan/why-plan/).

**3. Structure.** Before the first feature, set up the repo (the project folder, tracked by git) so it stays healthy: sensible folders, an `AGENTS.md` file of rules the AI reads on every task, git, and automatic checks. [Folder structure](/howtovibe/structure/folder-structure/).

**4. Build loop.** Now you build, one small task at a time: write a clear prompt, let the agent make a small change, run it, read what changed, and commit it. Repeat. This loop is where you spend most of your time. [Prompting](/howtovibe/prompting/how-agents-read/) and [Agents and models](/howtovibe/agents/pick-your-tools/).

**5. Check.** Before anything goes public, scan for the mistakes that hurt beginners most: keys in the code, keys sent to the browser, databases anyone can read. [Security](/howtovibe/security/the-big-ten/).

**6. Ship.** Put it online: a host for the app, a database, environment variables for your secrets, a domain, and CI (checks that run on every push). [Where to host](/howtovibe/ship/where-to-host/).

**7. Run.** A live app needs care: error alerts, backups, a cap on spending, and updates. [After launch](/howtovibe/after-launch/monitoring/).

## Which tool fits where

The three howtovibe tools each cover a different part of the path. They do not overlap much, and you can use any one without the others.

| Step | specstarter | groundwork | vibepatrol | Your coding agent |
| --- | --- | --- | --- | --- |
| 1. Spec | Yes: six clicks, a spec prompt and an `AGENTS.md` | Yes: the brief phase, as a full PRD | | |
| 2. Plan | | Yes: design, stack, threat model, infra, roadmap | | |
| 3. Structure | | Yes: scaffold and repo map | | Can set up the repo if you ask |
| 4. Build loop | | | | Yes: this is its job |
| 5. Check | | Adds vibepatrol to CI | Yes: `npx vibepatrol` | Can fix what the scan finds |
| 6. Ship | | Writes the infra plan | Runs in CI on every push | Can help with config |
| 7. Run | | Infra plan covers backups and costs | | |

**specstarter or groundwork?** They overlap at step 1. specstarter is the two-minute version: a web page, no install, one spec prompt. groundwork is the full kickoff inside Claude Code: it interviews you and writes a whole `docs/` folder plus a set-up repo. Use specstarter for small projects and quick experiments. Use groundwork when the project matters, will last more than a few weeks, or other people will work on it. The [toolkit overview](/howtovibe/toolkit/overview/) goes into more detail.

## How big should each step be?

Match the effort to the project. A weekend toy does not need a threat model.

| Project | Spec | Plan | Structure | Check | Ship |
| --- | --- | --- | --- | --- | --- |
| Weekend experiment, just for you | specstarter | Skip | git + `AGENTS.md` | Quick scan | Optional |
| Uni project or portfolio piece | specstarter | Light: stack + roadmap | Full | Scan + CI | Yes |
| Something real people will sign in to | groundwork | Full | Full | Scan + CI + RLS checks | Yes, with backups |

:::caution
"Real people sign in" is the line that changes everything. The moment you store other people's data, the security and backup steps stop being optional.
:::

## Check yourself

- [ ] You can name the seven steps in order.
- [ ] You know which tool helps with spec, plan and check.
- [ ] You have a rough idea how much planning your own project needs.

## Next

[Set up your machine](/howtovibe/start/setup-your-machine/)
