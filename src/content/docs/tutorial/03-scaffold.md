---
title: "Step 3: scaffold the app"
description: Create the Next.js app, check the rules file and folder map, run the first checks and push the project to GitHub.
sidebar:
  order: 3
---

Now you get a real, empty, runnable app with the safety rails already in place: lint, type checks, a test, CI and a rules file for your agent. No features yet. The goal of this step is a project where `npm run build` passes and every future change is checked automatically.

## Why bother

Agents build on whatever is there. If the first commit has no tests, no lint and no rules file, the agent has nothing to be held to, and a bad habit in file one is copied into file fifty. Starting with a healthy empty project is cheap. Fixing a messy one later is not. See [Folder structure](/howtovibe/structure/folder-structure/) and [Tests and checks](/howtovibe/structure/tests-and-checks/).

## 1. Let groundwork scaffold it

If you stopped groundwork before phase 6, start it again in Claude Code:

```text
/groundwork
```

It resumes at the scaffold phase and asks whether it may run the Next.js generator and install packages. Say yes. Behind the scenes this is the official generator, which you can also run yourself:

```bash
npx create-next-app@latest studybuddy-app
```

Its prompts (checked against the Next.js docs in December 2026) are: TypeScript yes, ESLint, Tailwind CSS yes, **`src/` directory yes** (the plan's folder map assumes `src/`), App Router, and the default import alias `@/*`. Recent versions can also add their own `AGENTS.md`. If you run the generator yourself, keep the `AGENTS.md` that groundwork writes and merge anything useful from the other one into it, so there is only one rules file.

:::note[Why a folder inside a folder?]
`create-next-app` makes a new folder for the app. If you let groundwork run it, it puts the app in your project root so it sits next to `docs/`. If you ran it by hand, move the files up one level, or run it with `.` as the project name inside an empty-of-code folder. Ask your agent to do the move if you are unsure; the prompt below is for exactly this kind of job.
:::

## 2. Check what you got

```bash
ls -a
cat package.json
```

You should see roughly this (your list will vary slightly):

```text
studybuddy/
├── AGENTS.md
├── CLAUDE.md
├── README.md  LICENSE  .gitignore  .env.example
├── package.json
├── src/app/                  the pages
├── docs/                     your plan from step 2
└── .github/workflows/ci.yml  checks on every pull request
```

In `package.json`, the `scripts` should include `dev`, `build`, `lint`, `typecheck` and `test`. Run them all:

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

All five should pass with no errors. If one fails, paste the exact error into your agent and ask it to fix only that.

Then start the app and look at it:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). A starter page means it works. Stop the server with `Ctrl+C`.

## 3. Read the rules file

Open `AGENTS.md`. It is the first thing every agent reads in this repo, so it is worth two minutes. [AGENTS.md](/howtovibe/structure/agents-md/) explains the idea. For StudyBuddy it should contain, in its own words:

| Part | What it should say |
|---|---|
| Read first | `docs/HANDBOOK.md`, the PRD's "Not in v1", the architecture, the roadmap |
| Commands | install, run, test, lint, typecheck, build and the vibepatrol scan |
| Stack | Next.js App Router, Supabase, Tailwind, Zod |
| Security rules | Never hardcode secrets. Only `NEXT_PUBLIC_` variables reach the browser. The Supabase secret key is used in one place at most. Every new table gets RLS, policies and tests in the same migration. |
| Scope rules | Build only the current task. Do not build the "Not in v1" list. |

Check that the security rules are present. They are the rules you will lean on in steps 5 to 7.

## 4. Add the folder map

```text
/groundwork-map
```

This adds a short `AGENTS.md` card inside the main folders (what lives here, what must not), a map in the root `AGENTS.md`, and `docs/playbooks/` with recipes such as "add a page" or "add a table". Cards keep the agent from reading the whole repo for every task. See [Repo map](/howtovibe/structure/repo-map/).

## 5. Put it on GitHub

First look at what git sees, then commit. The most important check is that `.env` files are **not** in the list.

```bash
git init
git status
cat .gitignore | grep env
```

You should see `.env*` patterns in `.gitignore`, and no `.env` or `.env.local` file in `git status`. Then:

```bash
git add .
git commit -m "chore: scaffold StudyBuddy with groundwork"
git branch -M main
```

Create an empty repository on [github.com/new](https://github.com/new) called `studybuddy`. Choose **Private**, and do not add a README or licence (you already have them). GitHub then shows the two commands to connect it. They look like this, with your own username:

```bash
git remote add origin https://github.com/YOUR-USERNAME/studybuddy.git
git push -u origin main
```

Open the repository on GitHub. Under **Actions** you should see the CI workflow run and go green.

:::tip[Work on branches from now on]
From step 4 onward, each change gets its own branch and a pull request. The habit is explained in [Git workflow](/howtovibe/structure/git-workflow/). The CI you just saw is what makes that safe.
:::

## An agent prompt for the job, if you did it by hand

If you ran the generator yourself and something is out of place, this is a good first use of the prompt shape from [The prompt shape](/howtovibe/prompting/the-prompt-shape/):

```text
Goal: the StudyBuddy project matches the folder map in docs/architecture/ARCHITECTURE.md
and passes lint, typecheck, tests and build.

Context: read AGENTS.md and docs/HANDBOOK.md first. The Next.js app may be in a
subfolder; the repo root should hold package.json, src/, docs/ and AGENTS.md.

Constraints: do not add packages. Do not change anything in docs/. Do not
delete files without telling me which ones. Keep exactly one AGENTS.md.

Done when: npm run lint, npm run typecheck, npm test and npm run build all pass,
and you have listed every file you moved or deleted.
```

## Check yourself

- [ ] `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` all pass.
- [ ] `npm run dev` shows a page at `localhost:3000`.
- [ ] There is exactly one `AGENTS.md`, and it has the security and scope rules.
- [ ] `.env` and `.env.local` are in `.gitignore` and not in `git status`.
- [ ] The repo is on GitHub and the CI run is green.
- [ ] You can name what each top-level folder is for.

## Next

[Step 4: your first feature, with the build loop](/howtovibe/tutorial/04-build-loop/)
