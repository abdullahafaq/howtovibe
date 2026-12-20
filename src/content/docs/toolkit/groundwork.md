---
title: groundwork
description: A Claude Code plugin with ten skills that interviews you and writes the PRD, design, architecture, threat model, infra plan, roadmap and a properly set-up repo.
sidebar:
  order: 3
---

groundwork starts your project the way a senior engineer would. It is a plugin for [Claude Code](https://code.claude.com/docs) that asks you plain-English questions, one at a time, and writes the real documents a professional team writes before building. It then sets up the repo and leaves rules behind so every future AI session sticks to the plan.

- **Source:** [github.com/abdullahafaq/groundwork](https://github.com/abdullahafaq/groundwork) (MIT licence).
- **Cost:** free. It runs inside your agent, so it uses your normal Claude Code usage.
- **Works with:** Claude Code as a plugin. The skills are plain Markdown in the open [Agent Skills](https://agentskills.io) format, so Codex and other agents can use them too.

## Why it exists

Most beginner projects do not die because the code is hard. They die because nobody decided what the thing was, which stack it used or what done looked like, so the AI kept guessing. groundwork runs that "day zero" with you. In Beginner mode it also explains every term (PRD, ADR, RLS, CI) the first time it appears. The full walkthrough is in [plan with groundwork](/howtovibe/plan/plan-with-groundwork/).

## Install

In Claude Code:

```text
/plugin install groundwork --marketplace abdullahafaq/groundwork
```

Or add the marketplace first, then install from it:

```text
/plugin marketplace add abdullahafaq/groundwork
/plugin install groundwork@groundwork
```

Then, in a new folder for your idea:

```text
/groundwork
```

## The ten skills

`/groundwork` runs the seven phase skills in order, with an approval gate after each. Every phase is also its own skill, so you can run one on its own.

| Skill | When | What it does | Writes |
| --- | --- | --- | --- |
| `/groundwork` | all | Asks the opening questions, runs each phase in order, resumes where you left off | `docs/HANDBOOK.md` |
| `/groundwork-brief` | phase 1 | Problem, users, user stories, MVP scope, what is not in v1 | `docs/product/PRD.md` |
| `/groundwork-design` | phase 2 | User flows, screens and their states, data model, API | `docs/design/DESIGN.md` |
| `/groundwork-stack` | phase 3 | Picks a boring, proven stack on purpose, with reasons | `docs/architecture/ARCHITECTURE.md`, ADRs |
| `/groundwork-security` | phase 4 | A beginner-friendly threat model and a baseline checklist | `docs/security/THREAT-MODEL.md` |
| `/groundwork-infra` | phase 5 | Environments, hosting, CI/CD, backups, monitoring, costs at 0, 100 and 10,000 users | `docs/infra/INFRA.md` |
| `/groundwork-scaffold` | phase 6 | Sets up the repo for your stack: README, CI, lint, tests, templates, `AGENTS.md` | repo files, `AGENTS.md`, `CLAUDE.md` |
| `/groundwork-plan` | phase 7 | Milestones and the first 10 to 20 small tasks with acceptance criteria | `docs/roadmap/ROADMAP.md` |
| `/groundwork-map` | after scaffold, or any time | Folder cards, a Map in the root `AGENTS.md`, and playbooks, then checks a fresh agent can find its way | `<folder>/AGENTS.md`, `docs/playbooks/` |
| `/groundwork-review` | any time | Reviews your docs and repo like a sceptical staff engineer, ranks gaps by severity, offers fixes | a review in the chat |

If another plugin already uses a name, use the full form, like `/groundwork:groundwork-brief`. You can also ask in plain words ("do a threat model for this repo") and Claude Code picks the skill.

## How a run goes

You choose two things at the start:

| Choice | Options |
| --- | --- |
| Explain level | **Beginner** explains every term. **Experienced** skips that. |
| Mode | **Guided** (default) stops after each phase to approve, change or skip. **Express** makes assumptions, asks only what it must, and lists them in an "Assumptions to check" section. |

Each phase reads the documents before it, so the stack matches the design, every threat has a fix and every roadmap task points back to a feature in the PRD. Progress lives in `docs/HANDBOOK.md`, so you can close the chat and pick up later.

groundwork stops at a healthy, empty-but-runnable project and a plan. It does not write your features. Before it installs packages, runs `git init` or creates GitHub issues, it asks. It never pushes.

## What you get

```text
AGENTS.md, CLAUDE.md, README.md, LICENSE, CONTRIBUTING.md, SECURITY.md
.env.example, .gitignore, .editorconfig, lint, format and test config
.github/workflows/ci.yml        install, lint, typecheck, test, build, vibepatrol
.github/dependabot.yml          weekly dependency updates
docs/HANDBOOK.md                status of every phase
docs/product/PRD.md
docs/design/DESIGN.md
docs/architecture/ARCHITECTURE.md and adr/
docs/security/THREAT-MODEL.md
docs/infra/INFRA.md
docs/roadmap/ROADMAP.md
```

The repo has a full worked example, [examples/studybuddy](https://github.com/abdullahafaq/groundwork/tree/main/examples/studybuddy), which is the same app the [tutorial](/howtovibe/tutorial/overview/) builds.

## Where it fits

- **Plan:** phases 1 to 5 and 7 write the planning documents. See [PRD, design and architecture](/howtovibe/plan/prd-design-architecture/).
- **Structure:** the scaffold writes your `AGENTS.md`, and `/groundwork-map` builds the [repo map](/howtovibe/structure/repo-map/).
- **Check:** the CI file it writes runs [vibepatrol](/howtovibe/toolkit/vibepatrol/) on every push.

## Honest limits

- It only works well if you answer honestly. Vague answers give vague documents.
- It is a Claude Code plugin first. Using it with other agents takes a few manual steps (the repo's `docs/OTHER-AGENTS.md` explains them).
- The documents are a starting point, not a guarantee. Read them, especially the "not in v1" list and the threat model, and change what is wrong.
- It is not a substitute for a real security review if you handle payments or sensitive data.

## specstarter or groundwork?

Use [specstarter](/howtovibe/toolkit/specstarter/) for a small project or quick experiment: no install, one spec prompt. Use groundwork when the project matters, will last more than a few weeks, or other people will work on it. The [toolkit overview](/howtovibe/toolkit/overview/) compares all three tools.
