---
title: specstarter
description: A no-AI web app that turns your idea into a clean build spec in six clicks, ready to paste into Claude Code, Cursor, Lovable, Bolt or any AI tool.
sidebar:
  order: 2
---

specstarter is a small web page. You answer six short questions, mostly by clicking, and it writes a structured spec prompt: what the app does, who it's for, its pages, its data, its stack, what not to build yet, how the AI should work, and the safety basics it must never skip. You paste that into your AI tool instead of a one-line wish.

- **Use it:** [abdullahafaq.github.io/specstarter](https://abdullahafaq.github.io/specstarter/). Nothing to install, nothing to sign up for.
- **Source:** [github.com/abdullahafaq/specstarter](https://github.com/abdullahafaq/specstarter) (MIT licence).

## Why it exists

When you type "make me an app for booking tutors", the AI has to guess everything: who uses it, which pages exist, what gets stored, which stack, how big v1 is. It guesses big. You get payments nobody asked for, an admin panel, three frameworks, an API key in the frontend, and a project that falls over at about 70%.

That isn't the AI being bad at code. It's being handed a vague brief. Engineers start with a short spec. specstarter is the two-minute version of one. [Why plan](/howtovibe/plan/why-plan/) explains the idea in more depth.

## The six steps

Picking an app type on step 1 pre-fills the later steps with sensible suggestions. You can untick anything, and the pages, data and "not building" lists each have an "add your own" box.

| # | Step | What you answer |
|---|---|---|
| 1 | **What** | Pick one of 12 app types (web app, marketplace or booking, AI app, browser extension, student project and more), plus an optional one-sentence description. |
| 2 | **Who** | Who it's for, and whether people need accounts (none, one kind of user, or several roles). |
| 3 | **Pages** | Which pages it needs. Suggestions come pre-ticked. |
| 4 | **Data** | What it needs to remember, with fields. Suggestions come pre-ticked. |
| 5 | **Stack** | What to build it with, or "Pick for me". |
| 6 | **Not building** | What you're not building yet (payments, admin dashboard, real-time chat and so on), plus an optional project name. |

The spec on the right updates as you go, and your answers are saved in your browser so a refresh doesn't lose them.

## Pick your tool

Above the preview, choose where you'll paste the spec. The content stays the same, only the framing changes:

| Target | What changes |
|---|---|
| **Any AI** | Neutral wording for any chat or coding tool. |
| **Claude Code** | Asks it to save the spec as `SPEC.md`, add a short `CLAUDE.md` that points to it, and write a plan to `PLAN.md` (or show it in plan mode) before any code. |
| **Cursor** | Asks Cursor to save the spec as a project rule (`.cursor/rules/spec.mdc` with `alwaysApply: true`) so every chat sees it. |
| **Lovable** / **Bolt** | Shorter and UI-first: screens with placeholder data, then real data page by page. |

## What you get

| Button | What it does |
|---|---|
| **Copy spec** | Copies the spec, ready to paste as your first message. |
| **Download .md** | Saves the spec as a Markdown file named after your project. |
| **Download AGENTS.md** | Saves the same content shaped as an `AGENTS.md` for the root of your repo, so agents follow it on every task. See [AGENTS.md](/howtovibe/structure/agents-md/). |
| **Share link** | Copies a link with your answers in it. |
| **Start over** | Clears everything, with an undo. |

The spec includes sections like "Out of scope for v1", "How to work" (ask up to 5 clarifying questions, propose a structure and plan, build a walking skeleton first, then one page at a time) and "Non-negotiables" (such as doing prices and permissions on the server). Each section is there to stop a specific way AI tools go wrong. The repo's [prompt design doc](https://github.com/abdullahafaq/specstarter/blob/main/docs/PROMPT-DESIGN.md) explains each one.

## Privacy

There's no AI inside, no API key, no account and no server. Nothing you type leaves your browser: no analytics, no tracking, no requests to other sites. Your answers live in your browser's local storage and in the part of the address after the `#`, which browsers never send to a server.

One thing to remember: anyone you send a share link to can read your answers, so leave anything private out of your description if you plan to share it.

## How it fits with groundwork

specstarter gives you a good first brief in two minutes. [groundwork](/howtovibe/toolkit/groundwork/) does the full professional kickoff (PRD, design, architecture, threat model, infra, roadmap and a set-up repo) through an interview with your agent.

They work best together: make the spec in specstarter, then start `/groundwork` and paste the spec when it asks what you're building. Its interview skips questions your earlier answers already settle. See [The toolkit](/howtovibe/toolkit/overview/) for the honest comparison.

## Run it locally (optional)

You don't need to, but if you want to hack on it or host your own copy, you need [Node.js](https://nodejs.org) 20.19 or newer:

```bash
git clone https://github.com/abdullahafaq/specstarter.git
cd specstarter
npm install
npm run dev
```

Every option in the wizard is plain data in `src/data/`, so adding an app type or page is one object in an array. The repo's [customising guide](https://github.com/abdullahafaq/specstarter/blob/main/docs/CUSTOMISING.md) has the details. Teachers can fork it and tailor the options for a course.

## Learn more

- Step-by-step walkthrough: [Write a spec](/howtovibe/plan/write-a-spec/)
- Used on a real app: [Tutorial: spec](/howtovibe/tutorial/01-spec/)

## Check yourself

- [ ] You've opened specstarter and clicked through all six steps for your idea.
- [ ] You picked the right target for your tool.
- [ ] You've read the "not building" section and agree with it.
- [ ] The spec is saved somewhere (copied into your tool, downloaded, or as `AGENTS.md` in your repo).

## Next

[groundwork](/howtovibe/toolkit/groundwork/)
