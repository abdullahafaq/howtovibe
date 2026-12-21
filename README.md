<p align="center">
  <img src="assets/logo.svg" alt="howtovibe" width="440">
</p>

<h1 align="center">howtovibe</h1>

<p align="center">
  <strong>Vibe coding, done the way a real engineer would do it.</strong><br>
  A free course that takes you from "make me an app" to a planned, tidy, secure app that's live on the internet.
</p>

<p align="center">
  <a href="https://howtovibe.iabd.dev/">Read the course</a> ·
  <a href="https://howtovibe.iabd.dev/tutorial/overview/">Tutorial</a> ·
  <a href="#whats-inside">What's inside</a> ·
  <a href="#the-toolkit">The toolkit</a> ·
  <a href="#run-it-locally">Run locally</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <a href="https://github.com/abdullahafaq/howtovibe/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/abdullahafaq/howtovibe/ci.yml?branch=main&style=for-the-badge&label=CI&labelColor=161514&logo=githubactions&logoColor=white"></a>
  <a href="https://github.com/abdullahafaq/howtovibe/actions/workflows/deploy.yml"><img alt="Deploy" src="https://img.shields.io/github/actions/workflow/status/abdullahafaq/howtovibe/deploy.yml?branch=main&style=for-the-badge&label=deploy&labelColor=161514&logo=github&logoColor=white"></a>
  <a href="LICENSE"><img alt="Licence: MIT" src="https://img.shields.io/badge/licence-MIT-FF7A4D?style=for-the-badge&labelColor=161514"></a>
  <a href="https://howtovibe.iabd.dev/"><img alt="Free, no sign-up" src="https://img.shields.io/badge/free%20%C2%B7%20no%20sign--up-F6F5F2?style=for-the-badge&labelColor=161514"></a>
</p>

---

I kept watching friends at uni build apps with AI tools. They'd get something that looked done in an afternoon, then it would fall over: the database was open to anyone, an API key sat in the browser, and after a week nobody (including the AI) could find anything in the code. None of that is about being clever. Engineers avoid it by following a handful of boring habits, and nobody was teaching those habits to people starting with AI.

So I wrote them down. howtovibe is the course I wish they'd had: how to plan, structure, prompt, secure, ship and run an app properly, in plain words, in the order you need it.

## Why

Typing "make me an app" into Claude Code, Grok Build (formerly Cursor) or Lovable works for a demo. For anything real, the same things go wrong every time:

| What happens | What an engineer does instead | Where the course covers it |
|---|---|---|
| The AI builds something different from what you meant | Writes a short spec first | [Plan](https://howtovibe.iabd.dev/plan/why-plan/) |
| The code turns into a maze the agent gets lost in | Keeps folders tidy and gives agents a map | [Structure](https://howtovibe.iabd.dev/structure/folder-structure/) |
| One huge prompt, one huge broken change | Makes small changes and reviews each one | [Prompting](https://howtovibe.iabd.dev/prompting/small-steps/) |
| Your Supabase data is readable by anyone | Turns on Row Level Security and checks it | [Security](https://howtovibe.iabd.dev/security/supabase-rls/) |
| A key leaks and the bill arrives | Keeps secrets on the server and sets spending caps | [Secrets](https://howtovibe.iabd.dev/security/secrets/) |
| "It works on my machine" | Deploys from git, with CI checking every change | [Ship it](https://howtovibe.iabd.dev/ship/where-to-host/) |

## What's inside

| Section | What you learn |
|---|---|
| **Start here** | What vibe coding is good and bad at, the whole path, setting up your machine, the terminal and git commands you need. |
| **1. Plan** | Writing a spec, what a PRD, design doc, architecture doc and threat model are, picking a boring stack. |
| **2. Structure** | Folder structure, `AGENTS.md` and `CLAUDE.md`, a repo map for agents, git branches and commits, tests as guard rails. |
| **3. Prompting** | How agents read your project, the prompt shape that works, the small-steps loop, reviewing AI code, getting unstuck, a prompt library. |
| **4. Agents and models** | Claude Code, Codex, Grok Build (formerly Cursor) and the rest, which model for which job, running several agents from one app with T3 Code, orchestration patterns and costs. |
| **5. Extend your agent** | Rules files, skills, plugins, MCP servers, subagents and hooks, and how to add them safely. |
| **6. Security** | The common leaks in AI-built apps, secrets and env vars, Supabase RLS, auth, AI features, scanning, and what to do if a key leaks. |
| **7. Ship it** | Choosing a host, Cloudflare, Vercel, Supabase, domains and DNS, secrets in production, CI with GitHub Actions. |
| **8. After launch** | Monitoring, backups, avoiding surprise bills, keeping dependencies updated, and the launch checklist. |
| **Tutorial** | Build StudyBuddy (Next.js, Supabase, Vercel) from idea to live site, using everything above. |
| **[Advanced](https://howtovibe.iabd.dev/advanced/)** | A separate course for people who already ship: races, failure, evals, security in depth, rollouts and incidents. |
| **Reference** | Glossary, cheatsheet, FAQ and further reading. |

## The toolkit

The course teaches the habits. Three small, free tools of mine do the boring parts at the right moment:

```text
  idea ──► specstarter ──► groundwork ──► build in small steps ──► vibepatrol ──► ship
           a clean spec    PRD, design,                             checks for
           in six clicks   architecture,                            leaked keys and
                           threat model,                            open databases
                           folder map
```

| Tool | What it does | Get it |
|---|---|---|
| [specstarter](https://github.com/abdullahafaq/specstarter) | A web app that turns your idea into a clear spec with a build plan. No AI, no API key. | [Open it](https://abdullahafaq.github.io/specstarter/) |
| [groundwork](https://github.com/abdullahafaq/groundwork) | A bundle of Agent Skills, for Claude Code, Codex, Grok Build and other coding agents, that interviews you and writes the professional kickoff docs, `AGENTS.md` and a repo map. | [Install guide](https://github.com/abdullahafaq/groundwork#install) |
| [vibepatrol](https://github.com/abdullahafaq/vibepatrol) | A CLI and GitHub Action that scans an AI-built app for leaked keys, open Supabase or Firebase, and AI keys in the browser. | `npx vibepatrol` |

They overlap a little on purpose: specstarter's spec is a good first answer for groundwork's interview, and groundwork plans your security while vibepatrol checks the code actually matches. The [toolkit overview](https://howtovibe.iabd.dev/toolkit/overview/) explains when to use which.

## Run it locally

The site is built with [Astro Starlight](https://starlight.astro.build/). You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
git clone https://github.com/abdullahafaq/howtovibe.git
cd howtovibe
npm install
npm run dev
```

Then open `http://localhost:4321/`.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally with live reload. |
| `npm run check` | Checks every page for broken internal links, em dashes, missing frontmatter and secret-shaped strings. |
| `npm run build` | Builds the static site into `dist/`. |
| `npm run preview` | Serves the built site. |

Every push to `main` is checked, scanned with vibepatrol and deployed to GitHub Pages.

## Contributing

Spotted a step that no longer works, or a sentence that confused you? That's the most useful thing you can report. Use the [Fix a page](https://github.com/abdullahafaq/howtovibe/issues/new/choose) form, or read [CONTRIBUTING.md](CONTRIBUTING.md) to send a fix yourself.

## Security

If a page gives unsafe advice, open a normal issue so it gets fixed in public. For problems with the site itself, see [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE) © 2026 Abdullah Afaq
